import crypto from "node:crypto";
import cors from "cors";
import express from "express";
import rateLimit from "express-rate-limit";
import helmet from "helmet";
import { ZodError } from "zod";
import { config, hasSmtpConfig } from "./config.js";
import { sendContactEmails } from "./email.js";
import { validateContactPayload } from "./validation.js";

// Express app is intentionally small and only serves the contact API surface.
const app = express();

app.disable("x-powered-by");
app.set("trust proxy", 1);

app.use(
  helmet({
    crossOriginResourcePolicy: { policy: "cross-origin" },
  }),
);

app.use(
  cors({
    origin(origin, callback) {
      if (!origin || config.allowedOrigins.length === 0 || config.allowedOrigins.includes(origin)) {
        callback(null, true);
        return;
      }
      callback(new Error("Origin not allowed by CORS"));
    },
    methods: ["POST", "OPTIONS", "GET"],
    allowedHeaders: ["Content-Type"],
  }),
);

app.use(express.json({ limit: "25kb" }));

// Rate limiting protects the email endpoint from abuse and noisy retries.
const contactLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  standardHeaders: true,
  legacyHeaders: false,
  message: {
    success: false,
    message: "Too many contact requests from this IP. Please try again later.",
  },
});

app.get("/api/health", (_req, res) => {
  res.status(200).json({
    success: true,
    service: "contact-api",
    smtpConfigured: hasSmtpConfig(),
  });
});

// Main contact endpoint validates payloads and then delegates email sending to the mailer module.
app.post("/api/contact", contactLimiter, async (req, res) => {
  const requestId = crypto.randomUUID();

  try {
    const payload = validateContactPayload(req.body);
    await sendContactEmails(payload);

    res.status(200).json({
      success: true,
      message: "Your message has been sent successfully.",
      requestId,
    });
  } catch (error) {
    if (error instanceof ZodError) {
      res.status(400).json({
        success: false,
        message: error.issues[0]?.message || "Invalid request data.",
        requestId,
      });
      return;
    }

    console.error(`[contact:${requestId}]`, error);
    res.status(500).json({
      success: false,
      message: "Unable to send your message right now. Please try again later.",
      requestId,
    });
  }
});

// Central error handler converts infrastructure and CORS failures into API-safe responses.
app.use((error, _req, res, _next) => {
  if (error?.message === "Origin not allowed by CORS") {
    res.status(403).json({
      success: false,
      message: "This origin is not allowed to access the contact API.",
    });
    return;
  }

  console.error("[server]", error);
  res.status(500).json({
    success: false,
    message: "Unexpected server error.",
  });
});

// Server startup log helps local development and deployment smoke checks.
app.listen(config.port, () => {
  console.log(`Contact API listening on http://localhost:${config.port}`);
  if (!hasSmtpConfig()) {
    console.warn("SMTP is not fully configured. Set SMTP_* and CONTACT_TO_EMAIL in .env before sending emails.");
  }
});
