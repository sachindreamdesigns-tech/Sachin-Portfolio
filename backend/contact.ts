import { contactRequestSchema, honeypotSchema, type ContactResponse } from "../shared/schemas/contact.js";
import { envKey } from "./env.js";
import { sendContactEmail } from "./resend.js";

// POST /api/contact sends contact-form messages to the inbox through Resend.
// Set in Vercel → Project → Settings → Environment Variables:
//   RESEND_API_KEY   the key from resend.com
//   CONTACT_TO       (optional) the address that receives messages; defaults to DEFAULT_TO
const DEFAULT_TO = "sachindreamdesigns@gmail.com";

interface Request {
  method?: string;
  body?: unknown;
}
interface Response {
  status(code: number): { json(body: ContactResponse): void };
}

export default async function handler(req: Request, res: Response) {
  if (req.method !== "POST") return res.status(405).json({ error: "Method not allowed" });
  if (honeypotSchema.safeParse(req.body).success) return res.status(200).json({ ok: true });

  const parsed = contactRequestSchema.safeParse(req.body ?? {});
  if (!parsed.success) {
    return res.status(400).json({ error: "Please fill in your name, a valid email and a message." });
  }
  const apiKey = envKey("RESEND_API_KEY");
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set in Vercel environment variables");
    return res.status(500).json({ error: "Contact form is not configured yet.", reason: "missing-api-key" });
  }

  try {
    const sent = await sendContactEmail(apiKey, envKey("CONTACT_TO") || DEFAULT_TO, parsed.data);
    if (!sent.ok) {
      console.error("contact: Resend rejected the email", sent.status, sent.detail);
      return res.status(502).json({ error: "Could not send right now.", reason: `resend-${sent.status}` });
    }
    return res.status(200).json({ ok: true });
  } catch (err) {
    console.error(err);
    return res.status(502).json({ error: "Could not send right now." });
  }
}
