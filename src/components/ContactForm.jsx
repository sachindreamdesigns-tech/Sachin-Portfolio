import React, { useState } from "react";
import { profile } from "../data.js";

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | error

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.company_website) return; // spam trap
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error();
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return <p className="form-ok">Thank you. Your message is on its way, and I usually reply within a day.</p>;
  }

  return (
    <form className="form" onSubmit={submit}>
      <label className="field"><input name="name" placeholder=" " required autoComplete="name" /><span>Your name</span></label>
      <label className="field"><input name="email" type="email" placeholder=" " required autoComplete="email" /><span>Your email</span></label>
      <label className="field"><input name="company" placeholder=" " autoComplete="organization" /><span>Company or role (optional)</span></label>
      <label className="field"><textarea name="message" rows="4" placeholder=" " required /><span>Tell me about it</span></label>
      <input className="hp" name="company_website" tabIndex="-1" autoComplete="off" aria-hidden="true" />
      <button className="btn" disabled={status === "sending"} data-cursor="Send">
        {status === "sending" ? "Sending…" : "Send message"} <i aria-hidden="true">→</i>
      </button>
      {status === "error" && (
        <p className="form-err">That didn't go through. Email me directly at <a href={`mailto:${profile.email}`}>{profile.email}</a>.</p>
      )}
    </form>
  );
}
