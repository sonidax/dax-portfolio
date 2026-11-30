import { z } from "zod";

export const PROJECT_TYPES = [
  "Website or web app",
  "AI ads and content",
  "Digital business card",
  "Instagram management",
  "Something else",
] as const;

export type ProjectType = (typeof PROJECT_TYPES)[number];

export const contactSchema = z.object({
  name: z
    .string()
    .trim()
    .min(1, "Fill in this field to continue.")
    .max(100, "Name must be 100 characters or fewer."),
  email: z
    .string()
    .trim()
    .min(1, "Fill in this field to continue.")
    .email("Enter a valid email address.")
    .max(200, "Email must be 200 characters or fewer."),
  projectType: z.enum(PROJECT_TYPES),
  message: z
    .string()
    .trim()
    .min(10, "Fill in this field to continue.")
    .max(2000, "Message must be 2000 characters or fewer."),
  website: z.string().optional(), // Honeypot field
  timestamp: z.number().optional(), // Client timestamp
  turnstileToken: z.string().optional(), // Cloudflare Turnstile token
});

export type ContactFormData = z.infer<typeof contactSchema>;
