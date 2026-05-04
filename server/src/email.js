import nodemailer from "nodemailer";
import { config, hasSmtpConfig } from "./config.js";

// Minimal HTML escaping prevents raw user input from breaking email markup.
const escapeHtml = (value = "") =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");

const nl2br = (value = "") => escapeHtml(value).replaceAll("\n", "<br />");

let transporter;

// Transporter is cached to avoid recreating SMTP connections for every request.
const getTransporter = () => {
  if (transporter) {
    return transporter;
  }

  transporter = nodemailer.createTransport({
    host: config.smtp.host,
    port: config.smtp.port,
    secure: config.smtp.secure,
    auth: {
      user: config.smtp.user,
      pass: config.smtp.pass,
    },
    requireTLS: !config.smtp.secure,
    tls: {
      minVersion: "TLSv1.2",
      rejectUnauthorized: true,
    },
  });

  return transporter;
};

// Admin email contains the full contact request for the internal team.
const buildAdminEmail = ({ name, email, phone, message }) => ({
  subject: "New Contact Form Submission",
  text: `New Contact Form Submission

Name: ${name}
Email: ${email}
Phone: ${phone}
Message:
${message}`,
  html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin-bottom: 16px;">New Contact Form Submission</h2>
      <table cellpadding="8" cellspacing="0" border="0" style="border-collapse: collapse;">
        <tr><td><strong>Name:</strong></td><td>${escapeHtml(name)}</td></tr>
        <tr><td><strong>Email:</strong></td><td>${escapeHtml(email)}</td></tr>
        <tr><td><strong>Phone:</strong></td><td>${escapeHtml(phone)}</td></tr>
      </table>
      <div style="margin-top: 16px;">
        <strong>Message:</strong>
        <div style="margin-top: 8px; padding: 12px; background: #f9fafb; border: 1px solid #e5e7eb; border-radius: 8px;">
          ${nl2br(message)}
        </div>
      </div>
    </div>
  `,
});

// Auto-reply gives the user immediate confirmation after a successful submission.
const buildAutoReplyEmail = ({ name }) => ({
  subject: "We received your message",
  text: `Hi ${name},

Thank you for contacting ${config.contactFromName}. We have received your message and will get back to you soon.

Regards,
${config.contactFromName}`,
  html: `
    <div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">
      <h2 style="margin-bottom: 12px;">Hi ${escapeHtml(name)},</h2>
      <p>Thank you for contacting <strong>${escapeHtml(config.contactFromName)}</strong>.</p>
      <p>We have received your message and our team will get back to you soon.</p>
      <p style="margin-top: 24px;">Regards,<br />${escapeHtml(config.contactFromName)}</p>
    </div>
  `,
});

export const sendContactEmails = async (payload) => {
  // SMTP configuration is checked here as a final safeguard before sending.
  if (!hasSmtpConfig()) {
    throw new Error("SMTP environment variables are not fully configured.");
  }

  const mailer = getTransporter();
  const adminEmail = buildAdminEmail(payload);
  const autoReply = buildAutoReplyEmail(payload);
  const fromHeader = `"${config.contactFromName}" <${config.smtp.user}>`;

  await Promise.all([
    mailer.sendMail({
      from: fromHeader,
      to: config.contactToEmail,
      replyTo: payload.email,
      subject: adminEmail.subject,
      text: adminEmail.text,
      html: adminEmail.html,
    }),
    mailer.sendMail({
      from: fromHeader,
      to: payload.email,
      subject: autoReply.subject,
      text: autoReply.text,
      html: autoReply.html,
    }),
  ]);
};
