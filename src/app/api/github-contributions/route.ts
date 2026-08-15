import { NextResponse } from "next/server";

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

function readAttr(tag: string, name: string) {
  const match = tag.match(new RegExp(`${name}="([^"]+)"`));
  return match?.[1] ?? null;
}

function parseCount(text: string) {
  if (text.includes("No contributions")) return 0;

  const match = text.match(/(\d[\d,]*) contribution/);
  return match ? Number(match[1].replace(/,/g, "")) : 0;
}

function escapeRegExp(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function parseContributions(html: string) {
  const days: Array<{ date: string; count: number }> = [];
  const dayTagPattern = /<td\b[^>]*\bdata-date="\d{4}-\d{2}-\d{2}"[^>]*>/g;

  for (const match of html.matchAll(dayTagPattern)) {
    const tag = match[0];
    const date = readAttr(tag, "data-date");
    const id = readAttr(tag, "id");

    if (!date || !id) continue;

    const tooltipPattern = new RegExp(
      `<tool-tip\\b[^>]*\\bfor="${escapeRegExp(id)}"[^>]*>([\\s\\S]*?)<\\/tool-tip>`
    );
    const tooltip = html.match(tooltipPattern)?.[1] ?? "";

    days.push({
      date,
      count: parseCount(tooltip),
    });
  }

  return days.sort((a, b) => a.date.localeCompare(b.date));
}

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const username = searchParams.get("username");
  const from = searchParams.get("from");
  const to = searchParams.get("to");

  if (!username || !from || !to || !DATE_RE.test(from) || !DATE_RE.test(to)) {
    return NextResponse.json(
      { error: "username, from, and to are required" },
      { status: 400 }
    );
  }

  const githubUrl = new URL(
    `https://github.com/users/${encodeURIComponent(username)}/contributions`
  );
  githubUrl.searchParams.set("from", from);
  githubUrl.searchParams.set("to", to);

  const response = await fetch(githubUrl, {
    headers: {
      Accept: "text/html",
      "User-Agent": "portfolio-github-activity",
    },
    next: { revalidate: 60 * 60 },
  });

  if (!response.ok) {
    return NextResponse.json(
      { error: "Unable to load GitHub contributions" },
      { status: response.status }
    );
  }

  const contributions = parseContributions(await response.text());

  return NextResponse.json({
    username,
    from,
    to,
    contributions,
  });
}
