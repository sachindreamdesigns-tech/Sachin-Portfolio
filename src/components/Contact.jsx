import { useState } from "react";
import Sheet from "./Sheet.jsx";
import ContactForm from "./ContactForm.jsx";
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
    <p className="contact__email">
      <a href={`mailto:${profile.email}`}>{profile.email}</a>
      <button type="button" className="btn btn--small swap" data-on={copied || undefined} onClick={copy}>
        <span>Copy address</span>
        <span aria-hidden="true"><svg className="tick" viewBox="0 0 16 16" width="14" height="14"><path d="M3 8.5 6.5 12 13 4.5" pathLength="1" /></svg>Copied</span>
      </button>
      <span className="sr-only" role="status">{copied ? "Email address copied" : ""}</span>
    </p>
  );
}

export default function Contact() {
  const links = [["LinkedIn", profile.linkedin], ["Behance", profile.behance], ["GitHub", profile.github]];
  return (
    <Sheet id="contact" className="contact">
      <div className="contact__grid">
        <div>
          <p className="contact__lead">If you're hiring a product designer who also builds the frontend, write to me.</p>
          <CopyEmail />
          <ul className="contact__links">
            {links.map(([label, url]) => <li key={label}><a href={url} target="_blank" rel="noreferrer">{label}</a></li>)}
            <li><a href={profile.resume} download="Sachin_M_Resume.pdf">Resume (PDF)</a></li>
          </ul>
        </div>
        <ContactForm />
      </div>
    </Sheet>
  );
}
