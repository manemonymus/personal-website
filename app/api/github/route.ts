import { NextResponse } from "next/server";

const GITHUB_USERNAME = "manemonymus";
const BASE = "https://api.github.com";
const HEADERS = {
  Accept: "application/vnd.github+json",
  "X-GitHub-Api-Version": "2022-11-28",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

export const revalidate = 3600; // revalidate every hour

export async function GET() {
  try {
    const [userRes, reposRes] = await Promise.all([
      fetch(`${BASE}/users/${GITHUB_USERNAME}`, { headers: HEADERS }),
      fetch(`${BASE}/users/${GITHUB_USERNAME}/repos?per_page=100&sort=pushed`, { headers: HEADERS }),
    ]);

    if (!userRes.ok || !reposRes.ok) {
      throw new Error("GitHub API error");
    }

    const [user, repos] = await Promise.all([userRes.json(), reposRes.json()]);

    // Top 5 repos by stars
    const topRepos = [...repos]
      .sort((a: { stargazers_count: number }, b: { stargazers_count: number }) => b.stargazers_count - a.stargazers_count)
      .slice(0, 5)
      .map((r: { name: string; description: string; language: string; stargazers_count: number; html_url: string; fork: boolean }) => ({
        name: r.name,
        description: r.description,
        language: r.language,
        stars: r.stargazers_count,
        url: r.html_url,
        fork: r.fork,
      }));

    // Language frequency
    const langs: Record<string, number> = {};
    for (const r of repos) {
      if (r.language && !r.fork) {
        langs[r.language] = (langs[r.language] ?? 0) + 1;
      }
    }
    const topLangs = Object.entries(langs)
      .sort(([, a], [, b]) => b - a)
      .slice(0, 6)
      .map(([name, count]) => ({ name, count }));

    return NextResponse.json({
      username: user.login,
      name: user.name,
      bio: user.bio,
      followers: user.followers,
      following: user.following,
      publicRepos: user.public_repos,
      avatarUrl: user.avatar_url,
      topRepos,
      topLangs,
    });
  } catch {
    return NextResponse.json({ error: "Failed to fetch GitHub data" }, { status: 500 });
  }
}
