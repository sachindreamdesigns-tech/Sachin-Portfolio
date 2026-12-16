import { createRootRouteWithContext, Outlet, redirect, useLocation } from "@tanstack/react-router";
import type { QueryClient } from "@tanstack/react-query";
import { Cursor } from "@/components/cursor";
import { Footer } from "@/components/footer";
import { Nav } from "@/components/nav";
import { ThemeToggle } from "@/components/theme-toggle";
import { useAppear } from "@/lib/motion";

// Old links keep working.
const MOVED: Record<string, { to: string; hash?: string }> = {
  "/experience": { to: "/about" },
  "/education": { to: "/about" },
  "/work": { to: "/projects" },
  "/contact": { to: "/", hash: "contact" },
  "/builder": { to: "/" },
};

export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  beforeLoad: ({ location }) => {
    const path = location.pathname.replace(/\/+$/, "") || "/";
    const moved = MOVED[path];
    if (moved) throw redirect({ href: moved.hash ? `${moved.to}#${moved.hash}` : moved.to, replace: true });
    if (path.startsWith("/work/")) throw redirect({ href: path.replace("/work/", "/projects/"), replace: true });
  },
  component: RootLayout,
});

function RootLayout() {
  const path = useLocation({ select: (l) => l.pathname });
  useAppear(path);
  return (
    <>
      <a href="#main" className="absolute top-[-100px] left-3 z-90 rounded-full bg-text px-4 py-2 text-bg focus:top-3 print:hidden">
        Skip to content
      </a>
      <Nav />
      <main id="main" key={path}>
        <Outlet />
      </main>
      <Footer />
      <ThemeToggle />
      <Cursor />
    </>
  );
}
