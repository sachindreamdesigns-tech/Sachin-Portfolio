// POST /api/contact: sends contact-form messages through Resend.
// Vercel environment variables: RESEND_API_KEY (required), CONTACT_TO (optional recipient).

const DEFAULT_TO = "sachindreamdesigns@gmail.com";

// Env var names are case-sensitive; accept RESEND_API_KEY however it was capitalised in Vercel.
const envKey = (name: string) => {
  const k = Object.keys(process.env).find((x) => x.toLowerCase() === name.toLowerCase());
  return k ? (process.env[k] ?? "").trim() : "";
};

const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch]!);

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as Record<string, unknown>;
  if (body.company_website) return Response.json({ ok: true }); // bot

  const clean = (v: unknown, max: number) => String(v ?? "").trim().slice(0, max);
  const name = clean(body.name, 100);
  const email = clean(body.email, 200);
  const company = clean(body.company, 200);
  const message = clean(body.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return Response.json({ error: "Fill in your name, a valid email and a message." }, { status: 400 });
  }

  const apiKey = envKey("RESEND_API_KEY");
  if (!apiKey) {
    console.error("contact: RESEND_API_KEY is not set");
    return Response.json({ error: "The contact form isn't set up yet." }, { status: 500 });
  }

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: "Portfolio <onboarding@resend.dev>",
        to: [envKey("CONTACT_TO") || DEFAULT_TO],
        reply_to: email,
        subject: `Portfolio message from ${name}${company ? ` (${company})` : ""}`,
        html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}<br><b>Company/role:</b> ${esc(company) || "None"}</p><p>${esc(message).replace(/\n/g, "<br>")}</p>`,
      }),
    });
    if (!r.ok) {
      console.error("contact: Resend rejected the email", r.status, await r.text());
      return Response.json({ error: "The message couldn't be sent right now." }, { status: 502 });
    }
    return Response.json({ ok: true });
  } catch (err) {
    console.error(err);
    return Response.json({ error: "The message couldn't be sent right now." }, { status: 502 });
  }
}
