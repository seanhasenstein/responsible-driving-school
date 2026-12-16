export const maxDuration = 60; // This function can run for a maximum of 60 seconds

import type { Db, ObjectId } from 'mongodb';
import { NextRequest, NextResponse } from 'next/server';

import { createIdNumber } from '@/utils';

import { ContactMessage } from '@/types';
import { connectToDb, contactMessage } from '@/db';
import {
  getContactTopic,
  getStudentQuestions,
  instructorChoices,
  senderChoices,
  studentAges,
  TopicField
} from '@/constants/contactTopics';
import { removeNonDigits } from '@/utils';
import { buildContactEmail, buildNotSavedAlertEmail } from '@/utils/contactEmail';
import { sendEmail } from '@/utils/mailgun';

type ContactFormBody = {
  name: string | undefined;
  email: string | undefined;
  phone: string | undefined;
  message: string | undefined;
  topic: string | undefined;
  sender: string | undefined;
  studentName: string | undefined;
  studentPhone: string | undefined;
  studentAge: string | undefined;
  city: string | undefined;
  highSchool: string | undefined;
  instructor: string | undefined;
  permitDate: string | undefined;
  hpField: string | undefined;
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function getReason(error: unknown) {
  return (error instanceof Error ? error.message : String(error)).slice(0, 500);
}

// The email has already been sent or has failed by now, so a problem saving its status should not
// change what the sender is told.
async function updateStatus(...args: Parameters<typeof contactMessage.updateContactMessageStatus>) {
  try {
    await contactMessage.updateContactMessageStatus(...args);
  } catch (error: unknown) {
    console.error('[contact] status_update_failed', error);
  }
}

async function sendNotSavedAlert(id: string, reason: string) {
  const { ALERT_EMAIL_TO, CONTACT_FORM_FROM } = process.env;

  if (!ALERT_EMAIL_TO || !CONTACT_FORM_FROM) {
    console.warn('[contact] alert_skipped', { id, reason: 'ALERT_EMAIL_TO is not set' });
    return;
  }

  try {
    await sendEmail({
      to: ALERT_EMAIL_TO,
      from: CONTACT_FORM_FROM,
      ...buildNotSavedAlertEmail(id, reason)
    });
  } catch (error: unknown) {
    console.error('[contact] alert_failed', { id, reason: getReason(error) });
  }
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  const userAgent = req.headers.get('user-agent') || 'unknown';

  try {
    const {
      name,
      email,
      phone,
      message,
      topic,
      sender,
      studentName,
      studentPhone,
      studentAge,
      city,
      highSchool,
      instructor,
      permitDate,
      hpField
    }: ContactFormBody = await req.json();

    if (hpField) {
      console.warn('[contact] honeypot_triggered', { ip, userAgent });
      return NextResponse.json({ message: 'Message sent successfully.' });
    }

    if (!name || !email || !phone || !message) {
      console.warn('[contact] validation_failed', { code: 'MISSING_FIELDS', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Missing required fields.', code: 'MISSING_FIELDS' } },
        { status: 400 }
      );
    }

    const trimmedName = name.trim();
    const trimmedEmail = email.trim().toLowerCase();
    const normalizedPhone = removeNonDigits(phone.trim());
    const trimmedMessage = message.trim();

    // A page that was loaded before topics existed sends none. Let it through as "other".
    const topicConfig = getContactTopic(topic || 'other');

    if (!topicConfig) {
      console.warn('[contact] validation_failed', { code: 'INVALID_TOPIC', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Invalid topic.', code: 'INVALID_TOPIC' } },
        { status: 400 }
      );
    }

    const trim = (value: unknown) => (typeof value === 'string' ? value.trim() : '');

    // Only keep the answers to the questions this topic asks.
    const topicAnswers: Record<TopicField, string> = {
      studentAge: '',
      city: '',
      highSchool: '',
      instructor: '',
      permitDate: ''
    };
    const submitted = { studentAge, city, highSchool, instructor, permitDate };

    for (const field of topicConfig.fields) {
      topicAnswers[field] = trim(submitted[field]);
    }

    // As above, only keep the answers to the questions that were asked.
    const questions = getStudentQuestions({
      topic: topicConfig.value,
      sender,
      instructor: topicAnswers.instructor
    });
    const senderAnswer = questions.asksSender
      ? senderChoices.find(choice => choice.value === sender)?.value
      : undefined;
    const trimmedStudentName = questions.asksStudentName ? trim(studentName) : '';
    const normalizedStudentPhone = questions.asksStudentPhone
      ? removeNonDigits(trim(studentPhone))
      : '';

    if (trimmedName.length < 2 || trimmedName.length > 100) {
      console.warn('[contact] validation_failed', { code: 'INVALID_NAME', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Invalid name.', code: 'INVALID_NAME' } },
        { status: 400 }
      );
    }

    if (trimmedEmail.length > 254 || !EMAIL_REGEX.test(trimmedEmail)) {
      console.warn('[contact] validation_failed', { code: 'INVALID_EMAIL', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Invalid email.', code: 'INVALID_EMAIL' } },
        { status: 400 }
      );
    }

    if (normalizedPhone.length !== 10) {
      console.warn('[contact] validation_failed', { code: 'INVALID_PHONE', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Invalid phone number.', code: 'INVALID_PHONE' } },
        { status: 400 }
      );
    }

    const wordCount = trimmedMessage.split(/\s+/).filter(Boolean).length;

    if (wordCount < 2 || trimmedMessage.length > 2000) {
      console.warn('[contact] validation_failed', { code: 'INVALID_MESSAGE', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Invalid message.', code: 'INVALID_MESSAGE' } },
        { status: 400 }
      );
    }

    if (
      topicConfig.requiredFields.some(field => !topicAnswers[field]) ||
      (questions.asksSender && !senderAnswer) ||
      (questions.requiresStudentName && !trimmedStudentName)
    ) {
      console.warn('[contact] validation_failed', { code: 'MISSING_TOPIC_FIELDS', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Missing required fields.', code: 'MISSING_TOPIC_FIELDS' } },
        { status: 400 }
      );
    }

    if (
      trimmedStudentName.length > 100 ||
      (normalizedStudentPhone && normalizedStudentPhone.length !== 10) ||
      Object.values(topicAnswers).some(answer => answer.length > 100) ||
      (topicAnswers.studentAge && !studentAges.includes(topicAnswers.studentAge)) ||
      (topicAnswers.instructor && !instructorChoices.includes(topicAnswers.instructor))
    ) {
      console.warn('[contact] validation_failed', { code: 'INVALID_TOPIC_FIELD', ip, userAgent });
      return NextResponse.json(
        { error: { message: 'Invalid details.', code: 'INVALID_TOPIC_FIELD' } },
        { status: 400 }
      );
    }

    const newMessageInput: ContactMessage = {
      topic: topicConfig.value,
      name: trimmedName,
      email: trimmedEmail,
      phone: normalizedPhone,
      message: trimmedMessage,
      ...(senderAnswer && { sender: senderAnswer }),
      ...(trimmedStudentName && { studentName: trimmedStudentName }),
      ...(normalizedStudentPhone && { studentPhone: normalizedStudentPhone }),
      ...(topicAnswers.studentAge && { studentAge: topicAnswers.studentAge }),
      ...(topicAnswers.city && { city: topicAnswers.city }),
      ...(topicAnswers.highSchool && { highSchool: topicAnswers.highSchool }),
      ...(topicAnswers.instructor && { instructor: topicAnswers.instructor }),
      ...(topicAnswers.permitDate && { permitDate: topicAnswers.permitDate })
    };

    const id = createIdNumber();

    // The email is how the school finds out about a message, so it is sent even when saving fails.
    let saved: { db: Db; _id: ObjectId } | undefined;
    let notSavedReason = '';

    try {
      const db = await connectToDb();
      const created = await contactMessage.createContactMessage(db, newMessageInput, id);
      saved = { db, _id: created.id };
    } catch (error: unknown) {
      notSavedReason = getReason(error);
      console.error('[contact] save_failed', { id, reason: notSavedReason });
    }

    let mailgunId: string | undefined;

    try {
      const { CONTACT_FORM_TO, CONTACT_FORM_BCC, CONTACT_FORM_FROM } = process.env;

      if (!CONTACT_FORM_TO || !CONTACT_FORM_BCC || !CONTACT_FORM_FROM) {
        throw new Error('Missing required .env variables.');
      }

      const email = await sendEmail({
        to: CONTACT_FORM_TO,
        bcc: CONTACT_FORM_BCC,
        from: CONTACT_FORM_FROM,
        replyTo: newMessageInput.email,
        ...buildContactEmail(newMessageInput, id)
      });
      mailgunId = email?.id;
    } catch (error: unknown) {
      const failureReason = getReason(error);
      console.error('[contact] email_failed', { id, failureReason });
      if (saved) await updateStatus(saved.db, saved._id, { status: 'failed', failureReason });
      return NextResponse.json(
        { error: { message: 'The message could not be sent.', code: 'EMAIL_FAILED' } },
        { status: 500 }
      );
    }

    if (saved) {
      await updateStatus(saved.db, saved._id, {
        status: 'sent',
        ...(mailgunId && { mailgunId })
      });
    } else {
      await sendNotSavedAlert(id, notSavedReason);
    }

    console.log('[contact] message_sent', { id });

    return NextResponse.json({ message: 'Message sent successfully.', id });
  } catch (error: unknown) {
    console.error(error);
    return NextResponse.json(
      {
        error: {
          message: 'An unexpected error occurred. Please try again.',
          code: 'API_ROUTE_ERROR'
        }
      },
      { status: 500 }
    );
  }
}
