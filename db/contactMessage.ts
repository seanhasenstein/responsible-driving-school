import { Db, ObjectId } from 'mongodb';

import { ContactMessage, SavedContactMessage } from '@/types';

const COLLECTION = 'contactFormMessages';

// Saved as pending before the email is sent, so that a message is never lost to a failed email.
export async function createContactMessage(
  db: Db,
  contactMessage: ContactMessage,
  referenceId: string
) {
  const now = new Date();
  const createdMessage = await db.collection<SavedContactMessage>(COLLECTION).insertOne({
    ...contactMessage,
    referenceId,
    status: 'pending',
    createdAt: now,
    statusUpdatedAt: now
  });
  return { id: createdMessage.insertedId, contactMessage };
}

type StatusUpdate =
  | { status: 'sent'; mailgunId?: string }
  | { status: 'failed'; failureReason: string };

export async function updateContactMessageStatus(db: Db, id: ObjectId, update: StatusUpdate) {
  await db
    .collection<SavedContactMessage>(COLLECTION)
    .updateOne({ _id: id }, { $set: { ...update, statusUpdatedAt: new Date() } });
}
