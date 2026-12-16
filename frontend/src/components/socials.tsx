import { PiBehanceLogo, PiGithubLogo, PiLinkedinLogo } from "react-icons/pi";
import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";

const LINKS = [
  { href: profile.linkedin, label: "LinkedIn", Icon: PiLinkedinLogo },
  { href: profile.behance, label: "Behance", Icon: PiBehanceLogo },
  { href: profile.github, label: "GitHub", Icon: PiGithubLogo },
];

export function Socials({ className }: { className?: string }) {
  return (
    <ul className={cn("flex gap-4", className)}>
      {LINKS.map(({ href, label, Icon }) => (
        <li key={label}>
          <a
            href={href}
            target="_blank"
            rel="noreferrer"
            aria-label={label}
            className="-m-2 grid size-10 place-items-center rounded-full [transition:color_250ms,transform_250ms_var(--ease-out)] hover:text-accent hover:[transform:translateY(-3px)]"
          >
            <Icon size={24} aria-hidden="true" />
          </a>
        </li>
      ))}
    </ul>
  );
}
