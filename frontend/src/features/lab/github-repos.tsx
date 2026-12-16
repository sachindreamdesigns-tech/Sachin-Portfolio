import { useQuery } from "@tanstack/react-query";
import { Button } from "@/components/ui/button";
import { profile } from "@/content/profile";
import { githubReposSchema } from "@shared/schemas/github";

const USER = profile.github.split("/").filter(Boolean).pop() ?? "";
const date = (iso: string) => new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });

async function fetchRepos({ signal }: { signal: AbortSignal }) {
  const r = await fetch(`https://api.github.com/users/${USER}/repos?sort=updated&per_page=6`, { signal });
  if (!r.ok) throw new Error(`GitHub returned ${r.status}`);
  return githubReposSchema.parse(await r.json()).filter((repo) => !repo.fork);
}

// My latest public repos, fetched live from the GitHub API.
export function GitHubRepos() {
  const repos = useQuery({ queryKey: ["github-repos", USER], queryFn: fetchRepos, retry: false });

  if (repos.isPending) {
    return (
      <p role="status" className="grid justify-items-start gap-4 text-muted">
        Loading repositories from GitHub…
      </p>
    );
  }

  if (repos.isError || !repos.data.length) {
    return (
      <div className="grid justify-items-start gap-4 text-muted">
        <p>{repos.isError ? "GitHub didn't respond, so the list can't load right now." : "There are no public repositories yet. New ones will appear here automatically."}</p>
        <Button variant="lab" asChild>
          <a href={profile.github} target="_blank" rel="noreferrer">
            Open my GitHub profile
          </a>
        </Button>
      </div>
    );
  }

  return (
    <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(100%,18rem),1fr))] border-t border-border">
      {repos.data.map((r) => (
        <li key={r.id} className="border-b border-line py-4 pr-4 pl-0">
          <a href={r.html_url} target="_blank" rel="noreferrer" className="font-[650]">
            {r.name}
          </a>
          <p className="text-muted">{r.description || "No description yet."}</p>
          <p className="mt-2 text-sm text-muted">{[r.language, `${r.stargazers_count} stars`, `updated ${date(r.updated_at)}`].filter(Boolean).join(", ")}</p>
        </li>
      ))}
    </ul>
  );
}
