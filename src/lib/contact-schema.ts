import { z } from "zod";

// Shared by the contact form (browser) and the server function that stores the message.
export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name.").max(100, "Name is too long."),
  email: z.email("Please enter a valid email address.").max(200, "Email is too long."),
  subject: z
    .string()
    .trim()
    .min(3, "Please add a short subject.")
    .max(150, "Subject is too long."),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Message is too long (2000 characters max)."),
  // Spam protection: a hidden field people leave empty, and how long the form was open.
  trap: z.string().max(200).default(""),
  elapsedMs: z.number().default(0),
});

export type ContactInput = z.input<typeof contactSchema>;
export type ContactField = "name" | "email" | "subject" | "message";

export const MIN_HUMAN_FILL_MS = 2500;

export function looksLikeSpam(input: { trap: string; elapsedMs: number }): boolean {
  return input.trap.trim().length > 0 || input.elapsedMs < MIN_HUMAN_FILL_MS;
}
