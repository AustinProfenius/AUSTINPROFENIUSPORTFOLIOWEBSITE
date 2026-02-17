import type { GitHubRepo } from "@/types/github";

const GITHUB_USERNAME = "austinprofenius";

export async function getRepos(): Promise<GitHubRepo[]> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${GITHUB_USERNAME}/repos?sort=updated&per_page=6&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github.v3+json",
          ...(process.env.GITHUB_TOKEN && {
            Authorization: `Bearer ${process.env.GITHUB_TOKEN}`,
          }),
        },
        next: { revalidate: 3600 },
      }
    );

    if (!res.ok) return [];

    const data = await res.json();

    return data
      .filter((repo: { fork: boolean }) => !repo.fork)
      .map(
        (repo: {
          name: string;
          description: string | null;
          stargazers_count: number;
          language: string | null;
          updated_at: string;
          html_url: string;
          fork: boolean;
        }): GitHubRepo => ({
          name: repo.name,
          description: repo.description,
          stars: repo.stargazers_count,
          language: repo.language,
          updatedAt: repo.updated_at,
          url: repo.html_url,
          fork: repo.fork,
        })
      );
  } catch {
    return [];
  }
}
