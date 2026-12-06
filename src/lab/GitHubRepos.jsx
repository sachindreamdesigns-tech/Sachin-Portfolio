import { useEffect, useState } from "react";
import { profile } from "../data.js";

const USER = profile.github.split("/").filter(Boolean).pop();
const date = (iso) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

// My latest public repos, fetched live from the GitHub API.
export default function GitHubRepos() {
  const [state, setState] = useState({ status: "loading", repos: [] });

  useEffect(() => {
    const ctrl = new AbortController();
    fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`, { signal: ctrl.signal })
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`GitHub returned ${r.status}`))))
      .then((repos) => setState({ status: "ok", repos: repos.filter((r) => !r.fork) }))
      .catch((e) => e.name !== "AbortError" && setState({ status: "error", repos: [] }));
    return () => ctrl.abort();
  }, []);

  if (state.status === "loading") return <p className="gh__note" role="status">Loading repositories from GitHub…</p>;

  if (!state.repos.length) {
    return (
      <div className="gh__note">
        <p>{state.status === "error" ? "GitHub didn't respond, so the list can't load right now." : "There are no public repositories yet. New ones will appear here automatically."}</p>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer">Open my GitHub profile</a>
      </div>
    );
  }

  return (
    <ul className="gh">
      {state.repos.map((r) => (
        <li key={r.id}>
          <a href={r.html_url} target="_blank" rel="noreferrer">{r.name}</a>
          <p>{r.description || "No description yet."}</p>
          <p className="gh__meta">{[r.language, `${r.stargazers_count} stars`, `updated ${date(r.updated_at)}`].filter(Boolean).join(", ")}</p>
        </li>
      ))}
    </ul>
  );
}
