import React, { useEffect, useState } from "react";
import { usePath } from "./router.jsx";
import Nav from "./components/Nav.jsx";
import Hud from "./components/Hud.jsx";
import Preloader from "./components/Preloader.jsx";
import { Cursor, reduced, useScrambleHover } from "./components/motion.jsx";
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
  const [loading, setLoading] = useState(() => {
    // plays once per browser session, on the home page
    let seen = false;
    try { seen = sessionStorage.getItem("intro") === "1"; } catch {}
    const show = path === "/" && !seen;
    if (show) document.documentElement.classList.add("loading"); // set before children read it
    return show;
  });
  const [wipe, setWipe] = useState("idle"); // idle | in | out
  useScrambleHover();

  useEffect(() => {
    if (!target) return;
    window.history.replaceState({}, "", target);
    window.dispatchEvent(new PopStateEvent("popstate"));
    const h = target.split("#")[1];
    if (h) setTimeout(() => document.getElementById(h)?.scrollIntoView(), 80);
  }, [target]);

  // A panel wipes across the screen between pages.
  useEffect(() => {
    window.__routeTransition = (go) => {
      if (reduced()) return go();
      setWipe("in");
      setTimeout(() => { go(); setWipe("out"); setTimeout(() => setWipe("idle"), 380); }, 320);
    };
    return () => { delete window.__routeTransition; };
  }, []);

  const page = path.startsWith("/projects/") ? <ProjectDetail slug={path.split("/")[2]} /> : <Home />;
  return (
    <>
      {loading && <Preloader onDone={() => { try { sessionStorage.setItem("intro", "1"); } catch {} setLoading(false); }} />}
      <a href="#main" className="skip">Skip to content</a>
      <Cursor />
      <Nav />
      <Hud />
      <main id="main" key={path} className="page">{page}</main>
      <div className={`wipe wipe--${wipe}`} aria-hidden="true"><span>Sachin<i>.</i></span></div>
    </>
  );
}
