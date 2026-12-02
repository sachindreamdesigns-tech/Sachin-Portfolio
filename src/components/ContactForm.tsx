"use client";

import { useState, type FormEvent } from "react";
import { profile } from "@/content/site";

type Status = "idle" | "sending" | "sent" | "error";

/** Sends to /api/contact (Resend). Errors say what to do next. */
export function ContactForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [message, setMessage] = useState("");

  const submit = async (e: FormEvent<HTMLFormElement>) => {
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
      const body = await res.json().catch(() => ({}));
      if (!res.ok) {
        setMessage(body.error || "The message didn't send.");
        setStatus("error");
        return;
      }
      setStatus("sent");
      form.reset();
    } catch {
      setMessage("The message didn't send. Check your connection.");
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <p className="text-lead" role="status">
        Message sent. I usually reply within a day.
      </p>
    );
  }

  const field = "grid gap-2";
  const labelCls = "text-meta font-medium";
  return (
    <form className="grid gap-7" onSubmit={submit}>
      <label className={field}>
        <span className={labelCls}>Your name</span>
        <input name="name" required autoComplete="name" className="field-input" />
      </label>
      <label className={field}>
        <span className={labelCls}>Your email</span>
        <input name="email" type="email" required autoComplete="email" className="field-input" />
      </label>
      <label className={field}>
        <span className={labelCls}>Company or role (optional)</span>
        <input name="company" autoComplete="organization" className="field-input" />
      </label>
      <label className={field}>
        <span className={labelCls}>What should we talk about?</span>
        <textarea name="message" rows={4} required className="field-input resize-y" />
      </label>
      <input className="absolute -left-[9999px] h-0 opacity-0" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden />
      <div className="flex flex-wrap items-center gap-5">
        <button className="btn btn--ink" disabled={status === "sending"}>
          {status === "sending" ? "Sending…" : "Send message"}
        </button>
        {status === "error" && (
          <p role="alert" className="text-meta text-[#B42318]">
            {message} Email me directly at{" "}
            <a className="underline" href={`mailto:${profile.email}`}>
              {profile.email}
            </a>
            .
          </p>
        )}
      </div>
    </form>
  );
}
