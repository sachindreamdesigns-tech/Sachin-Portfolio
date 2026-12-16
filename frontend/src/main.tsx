import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createRouter, RouterProvider } from "@tanstack/react-router";
import "@fontsource-variable/host-grotesk/wght.css";
import "@fontsource-variable/geist-mono/wght.css";
// Used only by the featured work section on the home page.
import "@fontsource-variable/bricolage-grotesque/wght.css";
import "@fontsource/instrument-serif/400-italic.css";
import "@fontsource/dm-mono/500.css";
import "./index.css";
import { routeTree } from "./routeTree.gen";

// Set the saved theme before the first paint, so a dark-mode visitor never sees a white flash.
try {
  document.documentElement.dataset.theme = localStorage.getItem("theme") === "dark" ? "dark" : "light";
} catch {
  // storage blocked (private mode): light it is
}

const queryClient = new QueryClient({ defaultOptions: { queries: { staleTime: 5 * 60_000, refetchOnWindowFocus: false } } });
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

const router = createRouter({
  routeTree,
  context: { queryClient },
  scrollRestoration: true,
  trailingSlash: "never",
  // Cross-fade between pages where the browser supports it; shared screenshots morph.
  // Jumps within a page and reduced motion skip it.
  defaultViewTransition: { types: ({ pathChanged }) => (pathChanged && !reduced() ? [] : false) },
});

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

const root = document.getElementById("root");
if (!root) throw new Error("index.html is missing #root");

createRoot(root).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  </StrictMode>,
);
