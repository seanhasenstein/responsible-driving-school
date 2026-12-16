import { getContactTopic } from '../constants/contactTopics';
import type { ContactMessage } from '../types';

import { formatPhoneNumber } from './index';

// The email the school receives for a contact form submission.
export function buildContactEmail(message: ContactMessage, id: string) {
  const topic = getContactTopic(message.topic);
  const shortLabel = topic?.shortLabel ?? 'General question';

  const details = [
    `Topic: ${topic?.label ?? message.topic}`,
    `Name: ${message.name}`,
    `Email: ${message.email}`,
    `Phone: ${formatPhoneNumber(message.phone)}`,
    message.studentName && `Student's name: ${message.studentName}`,
    message.studentAge && `Student's age: ${message.studentAge}`,
    message.city && `City or town: ${message.city}`,
    message.highSchool && `High school: ${message.highSchool}`,
    message.instructor && `Instructor: ${message.instructor}`,
    message.permitDate && `Permit issued: ${message.permitDate}`
  ].filter(Boolean);

  const heading = `Contact Form Submission [#${id}]`;

  return {
    subject: `${shortLabel}: ${message.name} [#${id}]`,
    text: [heading, details.join('\n'), `Message:\n${message.message}`].join('\n\n')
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
