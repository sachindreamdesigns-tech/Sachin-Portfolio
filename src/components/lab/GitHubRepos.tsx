"use client";

import { useEffect, useState } from "react";
import { profile } from "@/content/site";

type Repo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  fork: boolean;
};

const USER = profile.github.split("/").filter(Boolean).pop();

/** The latest public repos, fetched from GitHub when this station opens. */
export function GitHubRepos() {
  const [state, setState] = useState<{ status: "loading" | "ok" | "error"; repos: Repo[] }>({ status: "loading", repos: [] });

  useEffect(() => {
    let alive = true;
    fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`)
      .then((r) => (r.ok ? r.json() : Promise.reject(r.status)))
      .then((repos: Repo[]) => alive && setState({ status: "ok", repos: repos.filter((r) => !r.fork) }))
      .catch(() => alive && setState({ status: "error", repos: [] }));
    return () => {
      alive = false;
    };
  }, []);

  if (state.status === "loading") return <p className="station p-6 text-ink-soft">Loading repos from GitHub…</p>;

  if (!state.repos.length) {
    return (
      <div className="station flex flex-wrap items-center justify-between gap-4 p-6">
        <p>
          {state.status === "error"
            ? "GitHub didn't answer just now. The repos are one click away."
            : "Public repos will show up here as soon as they're on GitHub."}
        </p>
        <a className="btn btn--ink" href={profile.github} target="_blank" rel="noreferrer">
          Open GitHub
        </a>
      </div>
    );
  }

  return (
    <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {state.repos.map((r) => (
        <li key={r.id}>
          <a
            href={r.html_url}
            target="_blank"
            rel="noreferrer"
            className="station grid h-full content-start gap-2 p-5 transition-transform duration-200 ease-out hover:-translate-y-1"
          >
            <strong className="text-[1.0625rem] font-semibold">{r.name}</strong>
            <span className="text-meta text-ink-soft">{r.description || "No description yet."}</span>
            <span className="tnum mt-2 flex flex-wrap gap-3 text-meta text-ink-soft">
              {r.language && <span>{r.language}</span>}
              <span>{r.stargazers_count} stars</span>
              <span>
                Updated {new Date(r.updated_at).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}
              </span>
            </span>
          </a>
        </li>
      ))}
    </ul>
  );
}
