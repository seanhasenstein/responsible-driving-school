import type { ContactTopic, Sender } from '../constants/contactTopics';

export type ContactMessage = {
  topic: ContactTopic;
  name: string;
  email: string;
  phone: string;
  message: string;
  // Not asked for every topic. See studentName in contactTopics.
  sender?: Sender;
  studentName?: string;
  studentPhone?: string;
  studentAge?: string;
  city?: string;
  highSchool?: string;
  instructor?: string;
  permitDate?: string;
  hpField?: string;
};

// pending: saved, and the email has not been confirmed either way. One that stays pending means the
//   server stopped partway.
// sent: our email provider accepted the email. It does not mean that it was delivered or read.
// failed: the email was not sent. See failureReason.
export type ContactMessageStatus = 'pending' | 'sent' | 'failed';

export type SavedContactMessage = ContactMessage & {
  // The number shown to the sender and in the email's subject.
  referenceId: string;
  status: ContactMessageStatus;
  createdAt: Date;
  statusUpdatedAt: Date;
  // Mailgun's id for the email, to look it up in their logs.
  mailgunId?: string;
  failureReason?: string;
};
