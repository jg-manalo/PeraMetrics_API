import brevo from '../config/mail.js';

type EmailResponse = {
  messageId?: string | undefined;
  messageIds?: string[] | undefined;
};

export const sendEmail = async (
  to: string,
  subject: string,
  html: string
): Promise<EmailResponse> => {
  try {
    const response = await brevo.transactionalEmails.sendTransacEmail({
      sender: { email: process.env.BREVO_SENDER_EMAIL || '' },
      to: [{ email: to }],
      subject,
      htmlContent: html,
    });

    return response;
  } catch (error) {
    console.error('Error sending email:', error);
    throw error;
  }
};
