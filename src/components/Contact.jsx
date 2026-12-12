import { useRef, useState } from "react";
import { gsap, MOTION, useGSAP } from "../anim.js";
import ContactForm from "./ContactForm.jsx";
import { Arrow, Fit, Label, Roll, useMagnet } from "./ui.jsx";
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
  const root = useRef(null);
  const mail = useRef(null);
  useMagnet(mail, 0.35);
  useGSAP(() => {
    const mm = gsap.matchMedia();
    mm.add(MOTION, () => {
      gsap.from(".talk__line, .talk__actions > *, .talk__where, .talk__form", {
        y: 30, autoAlpha: 0, duration: 1, stagger: 0.09,
        scrollTrigger: { trigger: ".talk__line", start: "top 90%", once: true },
      });
    });
    return () => mm.revert();
  }, { scope: root });

  return (
    <section id="contact" ref={root} className="talk" aria-labelledby="contact-title">
      <div className="wrap">
        <Fit text="Let’s talk" id="contact-title" />
        <p className="talk__line">If you’re hiring a product designer who also builds the frontend, write to me.</p>
        <div className="talk__actions">
          <a href={`mailto:${profile.email}`} className="pill" ref={mail}><Roll text="Email me" /><Arrow /></a>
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
