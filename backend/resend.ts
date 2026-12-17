const esc = (s: string) => s.replace(/[&<>"]/g, (ch) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[ch] ?? ch);

interface Message {
  name: string;
  email: string;
  company: string;
  message: string;
}

// Sends one contact message through Resend. Returns the HTTP status and body text from Resend.
export async function sendContactEmail(apiKey: string, to: string, m: Message) {
  const r = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${apiKey}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from: "Portfolio <onboarding@resend.dev>",
      to: [to],
      reply_to: m.email,
      subject: `Portfolio message from ${m.name}${m.company ? ` (${m.company})` : ""}`,
      html: `<p><b>Name:</b> ${esc(m.name)}<br><b>Email:</b> ${esc(m.email)}<br><b>Company/role:</b> ${esc(m.company) || "—"}</p><p>${esc(m.message).replace(/\n/g, "<br>")}</p>`,
    }),
  });
  return { ok: r.ok, status: r.status, detail: r.ok ? "" : await r.text() };
}
