import { profile } from "@/content/site";
import { ContactForm } from "./ContactForm";
import { CopyEmail } from "./CopyEmail";

/** The information desk: how to reach Sachin. Then the colophon. */
export function Desk() {
  const links = [
    { label: "LinkedIn", href: profile.linkedin },
    { label: "Behance", href: profile.behance },
    { label: "GitHub", href: profile.github },
  ];
  return (
    <section id="contact" data-plan aria-labelledby="contact-title" className="relative bg-wall pt-[clamp(96px,16vh,180px)]">
      <div className="wrap grid gap-16 lg:grid-cols-12">
        <div className="lg:col-span-6">
          <h2 id="contact-title" className="text-heading font-semibold">
            Information desk
          </h2>
          <p className="mt-6 max-w-[40ch] text-lead text-ink-soft">
            Hiring for a product designer who ships React? {profile.relocation}. Write, and I&rsquo;ll reply within a day.
          </p>
          <div className="mt-12">
            <CopyEmail email={profile.email} />
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3">
            <li>
              <a className="u-link" href={`mailto:${profile.email}`}>
                Write an email
              </a>
            </li>
            {links.map((l) => (
              <li key={l.label}>
                <a className="u-link" href={l.href} target="_blank" rel="noreferrer">
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a className="u-link" href={profile.resume} download="Sachin_M_Resume.pdf">
                Catalogue (resume PDF)
              </a>
            </li>
          </ul>
        </div>
        <div className="lg:col-span-5 lg:col-start-8">
          <ContactForm />
        </div>
      </div>

      <footer className="wrap mt-[clamp(96px,14vh,160px)] grid gap-3 border-t-[1.5px] border-ink py-8 text-meta text-ink-soft sm:grid-cols-3">
        <p>Sachin M, {profile.location}</p>
        <p>Set in Switzer by the Indian Type Foundry. Built with Next.js, by me.</p>
        <p className="sm:text-right">
          <a className="u-link" href="#top">
            Back to the entrance
          </a>
        </p>
      </footer>
      <div className="floor" aria-hidden />
    </section>
  );
}
