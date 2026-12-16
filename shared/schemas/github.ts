import { z } from "zod";

export const githubRepoSchema = z.object({
  id: z.number(),
  name: z.string(),
  html_url: z.url(),
  description: z.string().nullable(),
  language: z.string().nullable(),
  stargazers_count: z.number(),
  updated_at: z.string(),
  fork: z.boolean(),
});

export const githubReposSchema = z.array(githubRepoSchema);

export type GithubRepo = z.infer<typeof githubRepoSchema>;
