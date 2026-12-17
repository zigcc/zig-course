// 从 GitHub 拉取贡献者数据，更新 course/appendix/contributors.md 中的静态名单。
// 用法：pnpm contributors（可选环境变量 GITHUB_TOKEN，用于提高 API 限额）
import { readFile, writeFile } from "node:fs/promises";

const API = "https://api.github.com/repos/zigcc/zig-course/contributors";
const PER_PAGE = 100;
const PAGE = new URL("../course/appendix/contributors.md", import.meta.url);
const START = "<!-- contributors:start -->";
const END = "<!-- contributors:end -->";

interface Contributor {
  login: string;
  type: string;
  html_url: string;
}

async function fetchContributors(): Promise<Contributor[]> {
  const headers: Record<string, string> = {
    Accept: "application/vnd.github+json",
  };
  const token = process.env.GITHUB_TOKEN;
  if (token) headers.Authorization = `Bearer ${token}`;

  const all: Contributor[] = [];
  for (let page = 1; ; page++) {
    const res = await fetch(`${API}?per_page=${PER_PAGE}&page=${page}`, {
      headers,
    });
    if (!res.ok) {
      throw new Error(`GitHub API 请求失败：${res.status} ${res.statusText}`);
    }
    const batch = (await res.json()) as Contributor[];
    all.push(...batch);
    if (batch.length < PER_PAGE) return all;
  }
}

const key = (c: Contributor) => c.login.toLowerCase();
const people = (await fetchContributors())
  .filter((c) => c.type !== "Bot")
  .sort((a, b) => (key(a) < key(b) ? -1 : 1));
if (people.length === 0) throw new Error("贡献者名单为空，已放弃写入");

// 头像使用行内 HTML：网页与 EPUB 会显示，PDF 会忽略标签、仅保留名字链接
const list = people
  .map(
    ({ login, html_url }) =>
      `- <img src="https://github.com/${login}.png?size=80" width="32" height="32" alt="" loading="lazy" /> [${login}](${html_url})`,
  )
  .join("\n");

const source = await readFile(PAGE, "utf8");
const start = source.indexOf(START);
const end = source.indexOf(END);
if (start < 0 || end < start) throw new Error("contributors.md 缺少名单标记");

await writeFile(
  PAGE,
  `${source.slice(0, start + START.length)}\n\n${list}\n\n${source.slice(end)}`,
);
console.log(`已更新 ${people.length} 位贡献者`);
