import { z } from "zod";

export const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

// Trimmed and cut to length the way the API always has, so a long message is shortened rather than refused.
const text = (max: number) => z.string().trim().transform((s) => s.slice(0, max));

export const contactRequestSchema = z.object({
  name: text(100).pipe(z.string().min(1, "Enter your name.")),
  email: text(200).pipe(z.string().regex(EMAIL, "Enter an email address like name@company.com.")),
  company: text(200).default(""),
  message: text(5000).pipe(z.string().min(1, "Write a short message so I know what it's about.")),
});

// Bots fill in the hidden company_website field; people never see it.
export const honeypotSchema = z.object({ company_website: z.string().min(1) });

export const contactResponseSchema = z.union([
  z.object({ ok: z.literal(true) }),
  z.object({ error: z.string(), reason: z.string().optional() }),
]);

export type ContactRequest = z.input<typeof contactRequestSchema>;
export type ContactResponse = z.infer<typeof contactResponseSchema>;
