import { instructors } from '../components/Instructors/pageContent';

export type ContactTopic =
  | 'new-student'
  | 'outside-county'
  | 'behind-the-wheel'
  | 'permit-road-test'
  | 'account-help'
  | 'other';

// The extra questions a topic can add to the contact form.
export type TopicField = 'studentAge' | 'city' | 'highSchool' | 'instructor' | 'permitDate';

// Whether the person filling out the form is the student or is writing for one.
export type Sender = 'student' | 'for-student';

type TopicConfig = {
  value: ContactTopic;
  // Shown in the form.
  label: string;
  // A short second line under the label in the form.
  note?: string;
  // Shown in the subject of the email sent to the school.
  shortLabel: string;
  // Extra questions shown for this topic, in the order listed, and which of them must be
  // answered.
  fields: TopicField[];
  requiredFields: TopicField[];
  // Whether someone writing for a student has to name them. 'unasked' also skips the question of
  // who the message is for, since it may not be about a student at all.
  studentName: 'required' | 'optional' | 'unasked';
  // Shown above the message box to prompt for the details we usually need.
  messageHint?: string;
};

// Listed in the order shown, most common reason first.
export const contactTopics: TopicConfig[] = [
  {
    value: 'new-student',
    label: 'Questions before signing up',
    note: 'Pricing, timing and pickup locations',
    shortLabel: 'Sign-up question',
    fields: ['studentAge', 'city', 'highSchool'],
    requiredFields: ['studentAge'],
    studentName: 'optional',
    messageHint: 'Let us know your questions and when the student would like to start.'
  },
  {
    value: 'behind-the-wheel',
    label: 'Behind-the-wheel scheduling',
    note: 'For current students',
    shortLabel: 'Behind-the-wheel',
    fields: ['instructor', 'permitDate'],
    requiredFields: [],
    studentName: 'required',
    messageHint: 'Include the days and times that work best for the student.'
  },
  {
    value: 'permit-road-test',
    label: 'Permit form or road test',
    note: 'MV3001 form, temps and license',
    shortLabel: 'Permit or road test',
    fields: [],
    requiredFields: [],
    studentName: 'required',
    messageHint: 'Include the student’s age and how far along they are in the online course.'
  },
  {
    value: 'account-help',
    label: 'Account or registration help',
    note: 'Login, email or payment problems',
    shortLabel: 'Account help',
    fields: [],
    requiredFields: [],
    studentName: 'required',
    messageHint: 'Tell us what happened. If an email address or name needs fixing, include it.'
  },
  {
    value: 'outside-county',
    label: 'I live outside Sheboygan County',
    note: 'Ask us before you register',
    shortLabel: 'Outside county',
    fields: ['city'],
    requiredFields: ['city'],
    studentName: 'optional',
    messageHint: 'Tell us a little about the student and what you are looking for.'
  },
  {
    value: 'other',
    label: 'Something else',
    note: 'Any other question',
    shortLabel: 'General question',
    fields: [],
    requiredFields: [],
    studentName: 'unasked'
  }
];

export const studentAges = ['Under 14', '14', '14½', '15', '16', '17', '18 or older'];

export const senderChoices: { value: Sender; label: string }[] = [
  { value: 'student', label: 'I’m the student' },
  { value: 'for-student', label: 'I’m contacting you for a student' }
];

export const NO_INSTRUCTOR = 'Not assigned yet';

export const instructorChoices = [NO_INSTRUCTOR, ...instructors.map(({ name }) => name)];

export function getContactTopic(value: unknown) {
  return contactTopics.find(topic => topic.value === value);
}

type Answers = { topic: unknown; sender?: unknown; instructor?: unknown };

// Which questions about the student apply, given the answers so far. The form and the server both
// use this, so that they always agree.
export function getStudentQuestions({ topic, sender, instructor }: Answers) {
  const studentName = getContactTopic(topic)?.studentName ?? 'unasked';
  const isForStudent = studentName !== 'unasked' && sender === 'for-student';
  const hasInstructor = !!instructor && instructor !== NO_INSTRUCTOR;

  return {
    asksSender: studentName !== 'unasked',
    asksStudentName: studentName === 'unasked' || isForStudent,
    requiresStudentName: studentName === 'required' && isForStudent,
    // Only for a first drive. An instructor who has been assigned already has the number.
    asksStudentPhone: topic === 'behind-the-wheel' && isForStudent && !hasInstructor
  };
}
