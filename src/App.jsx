import { useEffect } from "react";
import { usePath } from "./router.jsx";
import Nav from "./components/Nav.jsx";
import Home from "./pages/Home.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";

// Old links keep working and land on the matching section of the home page.
const redirects = {
  "/about": "/#about", "/experience": "/#experience", "/education": "/#experience",
  "/projects": "/#work", "/contact": "/#contact", "/lab": "/#lab", "/builder": "/",
};

export default function App() {
  const path = usePath().replace(/\/+$/, "") || "/";
  const target = redirects[path] || (path.startsWith("/work/") ? path.replace("/work/", "/projects/") : path.startsWith("/builder") ? "/" : null);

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
      <footer className="foot wrap">
        <p>Drawn in Bengaluru, built with React and plain CSS. © {new Date().getFullYear()} Sachin M.</p>
        <a href="#main">Back to top</a>
      </footer>
    </>
  );
}
