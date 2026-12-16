import { profile } from "../data.js";
import { PiBehanceLogo, PiGithubLogo, PiLinkedinLogo } from "react-icons/pi";

export function Socials({ className = "" }) {
  return (
    <ul className={`socials ${className}`}>
      <li><a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn"><PiLinkedinLogo size={24} aria-hidden="true" /></a></li>
      <li><a href={profile.behance} target="_blank" rel="noreferrer" aria-label="Behance"><PiBehanceLogo size={24} aria-hidden="true" /></a></li>
      <li><a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub"><PiGithubLogo size={24} aria-hidden="true" /></a></li>
    </ul>
  );
}

export default function Footer() {
  return (
    <footer className="foot">
      <div className="wrap foot__top">
        <div><p className="foot__k">Email :</p><a className="foot__v" href={`mailto:${profile.email}`}>{profile.email}</a></div>
        <div><p className="foot__k">Based in :</p><p className="foot__v">{profile.location}</p></div>
        <div className="foot__social"><p className="foot__k">Social :</p><Socials /></div>
      </div>
      <div className="wrap foot__bottom">
        <p>© {new Date().getFullYear()} Sachin M. All rights reserved.</p>
        <p>Designed and built by Sachin M <a href={profile.resume} className="foot__cv">Résumé (PDF)</a></p>
      </div>
    </footer>
  );
}
