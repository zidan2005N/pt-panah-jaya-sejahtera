import nodemailer from 'nodemailer';

const SALES_EMAIL = 'sales@panahjaya.co.id';

export async function sendRfqEmail(inquiry) {
  const { SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS, SMTP_FROM } = process.env;
  if (!SMTP_HOST || !SMTP_USER || !SMTP_PASS) {
    throw new Error('SMTP_HOST, SMTP_USER, and SMTP_PASS must be configured.');
  }

  const port = Number(SMTP_PORT || 587);
  if (!Number.isInteger(port) || port < 1 || port > 65535) {
    throw new Error('SMTP_PORT must be a valid port number.');
  }

  const transporter = nodemailer.createTransport({
    host: SMTP_HOST,
    port,
    secure: process.env.SMTP_SECURE
      ? process.env.SMTP_SECURE.toLowerCase() === 'true'
      : port === 465,
    auth: {
      user: SMTP_USER,
      pass: SMTP_PASS
    }
  });

  const fields = [
    ['RFQ Reference', inquiry.inquiry_code],
    ['Company', inquiry.company_name],
    ['Contact Person', inquiry.contact_person],
    ['Email', inquiry.email],
    ['Phone / WhatsApp', inquiry.phone || '-'],
    ['Industry', inquiry.industry || '-'],
    ['Service / Solution', inquiry.service_interest || '-'],
    ['Product Reference', inquiry.product_reference || '-'],
    ['Urgency', inquiry.urgency],
    ['Technical Details / Message', inquiry.message]
  ];

  await transporter.sendMail({
    from: SMTP_FROM || SMTP_USER,
    to: SALES_EMAIL,
    replyTo: inquiry.email,
    subject: `[RFQ] ${inquiry.inquiry_code} - ${inquiry.company_name.replace(/[\r\n]+/g, ' ')}`,
    text: fields.map(([label, value]) => `${label}: ${value}`).join('\n')
  });
}
