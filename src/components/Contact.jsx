import { useState } from "react";
import ContactForm from "./ContactForm.jsx";
import { Arrow, Fit, Label, Roll } from "./ui.jsx";
import { profile } from "../data.js";

function CopyEmail() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };
  return (
    <>
      <button type="button" className="pill pill--ghost swap" data-on={copied || undefined} onClick={copy}>
        <span>Copy address</span>
        <span aria-hidden="true"><svg className="tick" viewBox="0 0 16 16" width="14" height="14"><path d="M3 8.5 6.5 12 13 4.5" pathLength="1" /></svg>Copied</span>
      </button>
      <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
    </>
  );
}

export default function Contact() {
  return (
    <section id="contact" className="talk" aria-labelledby="contact-title">
      <div className="wrap">
        <Fit text="Let’s talk" id="contact-title" />
        <p className="talk__line">If you’re hiring a product designer who also builds the frontend, write to me.</p>
        <div className="talk__actions">
          <a href={`mailto:${profile.email}`} className="pill"><Roll text="Email me" /><Arrow /></a>
          <CopyEmail />
        </div>
        <p className="talk__where label">Bengaluru, IN ▪ Open to UAE, Netherlands, Luxembourg or remote</p>
        <details className="talk__form">
          <summary><Label as="span">Or send a message from here</Label></summary>
          <div className="talk__card"><ContactForm /></div>
        </details>
      </div>
    </section>
  );
}
