import { useState } from "react";
import { profile, services } from "../data.js";
import { contactPortrait } from "../portraits.js";
import { HiBubble } from "./ui.jsx";

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const CHECKS = {
  name: (v) => (v.trim() ? "" : "Enter your name."),
  email: (v) => (EMAIL.test(v.trim()) ? "" : "Enter an email address like name@company.com."),
  message: (v) => (v.trim() ? "" : "Write a short message so I know what it's about."),
};
const TOPICS = ["A full-time role", ...services.map((s) => s.title)];

function Field({ name, label, error, as: Tag = "input", children, ...rest }) {
  return (
    <div className={`fld ${error ? "has-error" : ""}`}>
      <label htmlFor={`c-${name}`}>{label}</label>
      <Tag id={`c-${name}`} name={name} aria-invalid={!!error} aria-describedby={error ? `c-${name}-err` : undefined} {...rest}>{children}</Tag>
      {error && <p className="fld__err" id={`c-${name}-err`}>{error}</p>}
    </div>
  );
}

export default function Contact() {
  const [status, setStatus] = useState("idle"); // idle | sending | sent | failed
  const [errors, setErrors] = useState({});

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
      // The topic travels in the "company" field the contact API already accepts; it lands in the subject line.
      const body = { name: data.name, email: data.email, company: data.topic || "", message: data.message };
      const res = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
      if (!res.ok) throw new Error(`Contact form returned ${res.status}`);
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("failed");
    }
  };

  return (
    <section id="contact" className="block contact" aria-labelledby="contact-title">
      <div className="wrap contact__grid">
        <figure className="contact__photo" data-appear>
          <img src={contactPortrait.src} width={contactPortrait.w} height={contactPortrait.h} alt={contactPortrait.alt} loading="lazy" />
          <HiBubble />
        </figure>
        <div>
          <h2 id="contact-title" className="h2" data-appear>Let's work together</h2>
          <p className="lead" data-appear>Hiring for a product designer who can also build, or have a product that needs both? Tell me about it.</p>
          {status === "sent"
            ? <p className="form-sent" role="status">Message sent. I'll reply to the email you gave, usually within a day.</p>
            : (
              <form className="cform" onSubmit={submit} onBlur={onBlur} noValidate data-appear>
                <Field name="name" label="Name" autoComplete="name" placeholder="Your name" error={errors.name} />
                <Field name="email" label="Email" type="email" inputMode="email" autoComplete="email" placeholder="you@company.com" error={errors.email} />
                <Field name="topic" label="What's it about?" as="select" defaultValue="">
                  <option value="" disabled>Select…</option>
                  {TOPICS.map((t) => <option key={t}>{t}</option>)}
                </Field>
                <Field name="message" label="What can I help you with?" as="textarea" rows={5} placeholder="Hello, I'd like to talk about…" error={errors.message} />
                <input className="hp" name="company_website" tabIndex={-1} autoComplete="off" aria-hidden="true" />
                <div className="cform__foot">
                  <button className="btn-o" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Submit"}</button>
                  <p className="cform__status" role="status">
                    {status === "failed" && <>The message didn't send. Email me at <a href={`mailto:${profile.email}`}>{profile.email}</a> instead.</>}
                  </p>
                </div>
              </form>
            )}
        </div>
      </div>
    </section>
  );
}
