import dotenv from "dotenv";

dotenv.config();

// Comma-separated environment values are normalized once here for safe reuse.
const splitCsv = (value = "") =>
  value
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

// Runtime configuration stays centralized so server modules do not read env directly.
export const config = {
  port: Number(process.env.SERVER_PORT || 3001),
  allowedOrigins: splitCsv(process.env.ALLOWED_ORIGINS),
  smtp: {
    host: process.env.SMTP_HOST || "smtpout.secureserver.net",
    port: Number(process.env.SMTP_PORT || 587),
    secure: String(process.env.SMTP_SECURE || "false").toLowerCase() === "true",
    user: process.env.SMTP_USER || "",
    pass: process.env.SMTP_PASS || "",
  },
  contactToEmail: process.env.CONTACT_TO_EMAIL || process.env.SMTP_USER || "",
  contactFromName: process.env.CONTACT_FROM_NAME || "LiPru Technologies",
};

// SMTP readiness check is reused by health checks and mail sending safeguards.
export const hasSmtpConfig = () =>
  Boolean(config.smtp.host && config.smtp.port && config.smtp.user && config.smtp.pass && config.contactToEmail);
