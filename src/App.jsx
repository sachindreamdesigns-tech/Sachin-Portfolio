import { useEffect } from "react";
import { usePath } from "./router.jsx";
import Nav from "./components/Nav.jsx";
import Cursor from "./components/Cursor.jsx";
import ThemeToggle from "./components/ThemeToggle.jsx";
import Footer from "./components/Footer.jsx";
import Lab from "./components/Lab.jsx";
import Home from "./pages/Home.jsx";
import AboutPage from "./pages/AboutPage.jsx";
import ProjectsPage from "./pages/ProjectsPage.jsx";
import ProjectDetail from "./pages/ProjectDetail.jsx";
import { useAppear } from "./anim.js";

// Old links keep working.
const redirects = {
  "/experience": "/about", "/education": "/about", "/work": "/projects", "/contact": "/#contact", "/builder": "/",
};

function Page({ path }) {
  if (path === "/about") return <AboutPage />;
  if (path === "/projects") return <ProjectsPage />;
  if (path === "/lab") return <Lab />;
  if (path.startsWith("/projects/")) return <ProjectDetail slug={path.split("/")[2]} />;
  return <Home />;
}

export default function App() {
  const path = usePath().replace(/\/+$/, "") || "/";
  const target = redirects[path] || (path.startsWith("/work/") ? path.replace("/work/", "/projects/") : null);

  useAppear(path);

  useEffect(() => {
    if (!target) return;
    window.history.replaceState({}, "", target);
    window.dispatchEvent(new PopStateEvent("popstate"));
  }, [target]);

  return (
    <>
      <a href="#main" className="skip">Skip to content</a>
      <Nav />
      <main id="main" key={path}>
        <Page path={path} />
      </main>
      <Footer />
      <ThemeToggle />
      <Cursor />
    </>
  );
}
