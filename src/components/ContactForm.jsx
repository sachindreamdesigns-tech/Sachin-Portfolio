import { useState } from "react";
import { profile } from "../data.js";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CHECKS = {
  name: (v) => (v.trim() ? "" : "Enter your name."),
  email: (v) => (EMAIL.test(v.trim()) ? "" : "Enter an email address like name@company.com."),
  message: (v) => (v.trim() ? "" : "Write a short message so I know what it's about."),
};

function Field({ name, label, hint, error, as: Tag = "input", ...rest }) {
  const describedBy = [hint && `${name}-hint`, error && `${name}-error`].filter(Boolean).join(" ") || undefined;
  return (
    <div className={`field ${error ? "has-error" : ""}`}>
      <label htmlFor={`f-${name}`}>{label}</label>
      {hint && <p className="field__hint" id={`${name}-hint`}>{hint}</p>}
      <Tag id={`f-${name}`} name={name} aria-invalid={!!error} aria-describedby={describedBy} {...rest} />
      {error && <p className="field__error" id={`${name}-error`}>{error}</p>}
    </div>
  );
}

export default function ContactForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});

  // Check a field when the visitor leaves it, not while they type. Tabbing past an
  // empty field isn't an error yet; submitting is.
  const onBlur = (e) => {
    const { name, value } = e.target;
    const check = CHECKS[name];
    if (check && (value || errors[name])) setErrors((x) => ({ ...x, [name]: check(value) }));
  };

  const submit = async (e) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form));
    if (data.company_website) return;
    const found = Object.fromEntries(Object.entries(CHECKS).map(([k, check]) => [k, check(data[k] || "")]));
    setErrors(found);
    const first = Object.keys(found).find((k) => found[k]);
    if (first) return form.elements[first].focus();

    setStatus("sending");
    try {
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(data) });
      if (!res.ok) throw new Error(`Contact form returned ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("failed");
    }
  };

  if (status === "sent") {
    return <p className="form-done" role="status"><svg className="tick tick--big" viewBox="0 0 16 16" width="28" height="28" aria-hidden="true"><path d="M3 8.5 6.5 12 13 4.5" pathLength="1" /></svg>Message sent. I'll reply to the email you gave, usually within a day.</p>;
  }

  return (
    <form className="form" onSubmit={submit} onBlur={onBlur} noValidate>
      <Field name="name" label="Your name" autoComplete="name" error={errors.name} />
      <Field name="email" label="Email" type="email" autoComplete="email" inputMode="email" error={errors.email} />
      <Field name="company" label="Company or role (optional)" autoComplete="organization" />
      <Field name="message" label="Message" as="textarea" rows={5} hint="The role or project, and when you'd like to start." error={errors.message} />
      <input className="hp" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
      <button className="btn btn--primary" disabled={status === "sending"}>
        {status === "sending" ? "Sending…" : "Send message"}
      </button>
      <p className="form__status" role="status">
        {status === "failed" && <>The message didn't send. Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.</>}
      </p>
    </form>
  );
}
