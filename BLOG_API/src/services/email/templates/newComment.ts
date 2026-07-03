import { resend } from "../../../lib/resend/email.js";

export async function sendNewCommentEmail(args: {
  postTitle: string;
  comment: string;
  authorEmail: string;
}) {
  return resend.emails.send({
    from: 'DBlog <onboarding@resend.dev>',
    to: args.authorEmail,
    subject: `New comment on "${args.postTitle}"`,
    html: `
      <h2>Someone commented on your post</h2>

      <p><strong>Post:</strong> ${args.postTitle}</p>

      <p>${args.comment}</p>

      <p>Visit your dashboard to moderate it.</p>
    `,
  });
}