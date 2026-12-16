import { profile } from "@/content/profile";
import { cn } from "@/lib/cn";
import { monoLabel, wrap } from "@/lib/classes";
import { Socials } from "./socials";

const key = cn(monoLabel, "opacity-85");
const value = "block text-lg font-semibold";

export function Footer() {
  return (
    <footer className="mt-section bg-accent pt-12 pb-8 text-white [main:has(>#contact:last-child)+&]:mt-0">
      <div className={cn(wrap, "relative flex flex-wrap justify-between gap-6 pb-8")}>
        <div>
          <p className={key}>Email :</p>
          <a className={cn(value, "hover:underline")} href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
        </div>
        <div>
          <p className={key}>Based in :</p>
          <p className={value}>{profile.location}</p>
        </div>
        <div>
          <p className={key}>Social :</p>
          <Socials className="mt-2" />
        </div>
      </div>
      <div className={cn(wrap, "flex flex-wrap justify-between gap-3 border-t border-[rgb(255_255_255/0.45)] pt-6 text-sm *:relative")}>
        <p>© {new Date().getFullYear()} Sachin M. All rights reserved.</p>
        <p>
          Designed and built by Sachin M{" "}
          <a href={profile.resume} className="ml-3 underline">
            Résumé (PDF)
          </a>
        </p>
      </div>
    </footer>
  );
}
