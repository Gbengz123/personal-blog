import { Resend } from 'resend';
if (process.env.NODE_ENV !== 'production') {
  await import('dotenv/config');
}

export const resend = new Resend(process.env.RESEND_API_KEY);