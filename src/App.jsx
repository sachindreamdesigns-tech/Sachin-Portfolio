import { useEffect } from "react";
import { usePath } from "./router.jsx";
import Nav from "./components/Nav.jsx";
import Home from "./pages/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import { profile } from "./data.js";
import { useReveal } from "./motion.jsx";

// Old links keep working and land on the matching section of the home page.
const redirects = {
  "/about": "/#about", "/experience": "/#experience", "/education": "/#experience",
  "/projects": "/#work", "/contact": "/#contact", "/lab": "/#lab", "/builder": "/",
};

export default function App() {
  const path = usePath().replace(/\/+$/, "") || "/";
  const target = redirects[path] || (path.startsWith("/work/") ? path.replace("/work/", "/projects/") : path.startsWith("/builder") ? "/" : null);

  useReveal(path);

  useEffect(() => {
    if (!target) return;
    window.history.replaceState({}, "", target);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, [target]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main">
        {path.startsWith("/projects/") ? <ProjectDetail slug={path.split("/")[2]} /> : <Home />}
      </main>
      <footer className="foot field-ink">
        <div className="wrap foot__inner">
          <p className="foot__word" lang="kn" aria-hidden="true" data-reveal><span>ಕನಸು</span></p>
          <p className="foot__line">Kanasu means dream. Designed and built in Bengaluru with React and plain CSS.</p>
          <ul className="foot__links">
            <li><a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn</a></li>
            <li><a href={profile.behance} target="_blank" rel="noreferrer">Behance</a></li>
            <li><a href={profile.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href="#main">Back to top</a></li>
          </ul>
          <p className="foot__copy">© {new Date().getFullYear()} Sachin M</p>
        </div>
      </footer>
    </>
  );
}
