import { getContactTopic } from '../constants/contactTopics';
import type { ContactMessage } from '../types';

import { formatPhoneNumber } from './index';

// Always says something, so that the school never has to guess whether the sender is the student.
function getStudentLine({ sender, studentName }: ContactMessage) {
  if (sender === 'student') return 'Same person';
  if (studentName) return studentName;
  return sender === 'for-student' ? 'Name not given' : 'Not specified';
}

// The email the school receives for a contact form submission.
export function buildContactEmail(message: ContactMessage, id: string) {
  const topic = getContactTopic(message.topic);
  const shortLabel = topic?.shortLabel ?? 'General question';

  const sender = [
    `Sent by: ${message.name}`,
    `Email: ${message.email}`,
    `Phone: ${formatPhoneNumber(message.phone)}`
  ];

  const student = [
    `Student: ${getStudentLine(message)}`,
    message.studentPhone && `Student's cell: ${formatPhoneNumber(message.studentPhone)}`,
    message.studentAge && `Student's age: ${message.studentAge}`,
    message.city && `City or town: ${message.city}`,
    message.highSchool && `High school: ${message.highSchool}`,
    message.instructor && `Instructor: ${message.instructor}`,
    message.permitDate && `Permit issued: ${message.permitDate}`
  ].filter(Boolean);

  const heading = `Contact Form Submission [#${id}]`;

  return {
    subject: `${shortLabel}: ${message.name} [#${id}]`,
    text: [
      heading,
      `Reason: ${topic?.label ?? message.topic}`,
      sender.join('\n'),
      student.join('\n'),
      `Message:\n${message.message}`
    ].join('\n\n')
  };
}

// The email the developer receives when a message reached the school but could not be saved. The
// sender's details are left out, since the school's email has them.
export function buildNotSavedAlertEmail(id: string, reason: string) {
  return {
    subject: `Website alert: contact message not saved [#${id}]`,
    text: [
      'The email to the school was sent, but the message could not be saved to the database.',
      `Reference number: #${id}\nReason: ${reason}`
    ].join('\n\n')
  };
}
