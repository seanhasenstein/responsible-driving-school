import { getMailgunAuthToken, getMailgunDomain } from '../constants/mailgun';

interface SendEmailInput {
  to: string;
  from: string;
  subject: string;
  text: string;
  html?: string;
  bcc?: string;
  replyTo?: string;
  attachment?: string;
}

export async function sendEmail({
  to,
  from,
  subject,
  text,
  html,
  bcc,
  replyTo,
  attachment
}: SendEmailInput) {
  const form = new FormData();
  const endpoint = `https://api.mailgun.net/v3/${getMailgunDomain()}/messages`;

  form.append('to', to);
  form.append('from', from);
  form.append('subject', subject);
  form.append('text', text);

  if (html) form.append('html', html);
  if (bcc) form.append('bcc', bcc);
  if (replyTo) form.append('h:Reply-To', replyTo);
  if (attachment) form.append('attachment', attachment);

  const response = await fetch(endpoint, {
    method: 'POST',
    body: form,
    // Give up before the server's own time limit, so that the failure can still be recorded.
    signal: AbortSignal.timeout(20_000),
    headers: {
      Authorization: getMailgunAuthToken()
    }
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(`Mailgun send failed (${response.status}): ${JSON.stringify(data)}`);
  }

  return data;
}
