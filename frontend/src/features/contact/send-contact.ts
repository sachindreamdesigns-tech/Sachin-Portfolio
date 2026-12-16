import { contactResponseSchema, type ContactRequest } from "@shared/schemas/contact";

export async function sendContact(body: ContactRequest) {
  const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const reply = contactResponseSchema.safeParse(await res.json().catch(() => null));
  if (!res.ok || !reply.success || !("ok" in reply.data)) throw new Error(`Contact form returned ${res.status}`);
  return reply.data;
}
