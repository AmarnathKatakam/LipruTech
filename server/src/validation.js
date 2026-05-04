import { z } from "zod";

const phonePattern = /^[0-9+\-\s()]{7,20}$/;

// Contact schema mirrors the frontend form and enforces server-side trust boundaries.
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Name is required").max(100, "Name is too long"),
  email: z.string().trim().email("Valid email is required").max(255, "Email is too long"),
  phone: z
    .string()
    .trim()
    .min(7, "Phone must be at least 7 characters")
    .max(20, "Phone must be at most 20 characters")
    .regex(phonePattern, "Valid phone number is required"),
  message: z.string().trim().min(10, "Message is required").max(2000, "Message is too long"),
});

export const validateContactPayload = (payload) => contactSchema.parse(payload);
