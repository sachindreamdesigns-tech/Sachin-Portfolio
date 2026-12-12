import { useEffect } from "react";
import { usePath } from "./router.jsx";
import Nav from "./components/Nav.jsx";
import Home from "./pages/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import { profile } from "./data.js";
import { useRefreshOnLoad, useSmoothScroll } from "./anim.js";
import { Roll } from "./components/ui.jsx";

// Old links keep working and land on the matching section of the home page.
const redirects = {
  "/about": "/#about", "/experience": "/#experience", "/education": "/#experience",
  "/projects": "/#work", "/work": "/#work", "/contact": "/#contact", "/lab": "/#lab", "/builder": "/",
};

export default function App() {
  const path = usePath().replace(/\/+$/, "") || "/";
  const target = redirects[path] || (path.startsWith("/work/") ? path.replace("/work/", "/projects/") : path.startsWith("/builder") ? "/" : null);

  useSmoothScroll();
  useRefreshOnLoad(path);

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
      <footer className="foot">
        <p className="foot__copy">© {new Date().getFullYear()} Sachin M ▪ Bengaluru, IN</p>
        <ul className="foot__links">
          <li><a href={`mailto:${profile.email}`} className="foot__cell"><Roll text="Email" /></a></li>
          <li><a href={profile.linkedin} target="_blank" rel="noreferrer" className="foot__cell"><Roll text="LinkedIn" /></a></li>
          <li><a href={profile.behance} target="_blank" rel="noreferrer" className="foot__cell"><Roll text="Behance" /></a></li>
          <li><a href={profile.github} target="_blank" rel="noreferrer" className="foot__cell"><Roll text="GitHub" /></a></li>
        </ul>
      </footer>
    </>
  );
}
