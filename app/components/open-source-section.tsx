"use client";

import { useEffect, useRef, useState } from "react";
import { Github, Star, GitFork } from "lucide-react";

import { formatDate } from "@/app/lib/desktop-release";
import Image from "next/image";
type RepoResponse = {
  full_name: string;
  description: string;
  stargazers_count: number;
  forks_count: number;
  license: {
    name: string;
  } | null;
  updated_at: string;
  html_url: string;
};

type CommitResponse = {
  commit: {
    author: {
      date: string;
    };
  };
};

const REPO_URL = "https://api.github.com/repos/StrafeChat/web.strafe.chat";

async function loadRepoActivity(): Promise<{ repo: RepoResponse; grid: number[][] }> {
  const cachedRepo = sessionStorage.getItem("repo");
  const cachedGrid = sessionStorage.getItem("commitGrid");
  if (cachedRepo && cachedGrid) {
    return { repo: JSON.parse(cachedRepo) as RepoResponse, grid: JSON.parse(cachedGrid) as number[][] };
  }

  const [repo, commits] = await Promise.all([
    fetch(REPO_URL).then((r) => r.json() as Promise<RepoResponse>),
    fetch(`${REPO_URL}/commits?per_page=100`).then((r) => r.json() as Promise<CommitResponse[]>),
  ]);
  if (typeof repo?.stargazers_count !== "number") {
    throw new Error("GitHub repository details unavailable");
  }

  const map = new Map<string, number>();
  for (const c of Array.isArray(commits) ? commits : []) {
    const day = c.commit.author.date.slice(0, 10);
    map.set(day, (map.get(day) ?? 0) + 1);
  }

  const today = new Date();
  const grid: number[][] = [];
  for (let i = 0; i < 52; i++) {
    const col: number[] = [];
    for (let j = 0; j < 7; j++) {
      const date = new Date(today);
      date.setDate(today.getDate() - (51 - i) * 7 - (6 - j));
      const count = map.get(date.toISOString().slice(0, 10)) ?? 0;
      col.push(Math.min(count / 4, 1));
    }
    grid.push(col);
  }

  sessionStorage.setItem("repo", JSON.stringify(repo));
  sessionStorage.setItem("commitGrid", JSON.stringify(grid));
  return { repo, grid };
}

export function OpenSourceSection() {
  const [repo, setRepo] = useState<RepoResponse | null>(null);
  const [commitGrid, setCommitGrid] = useState<number[][]>([]);
  const sectionRef = useRef<HTMLElement | null>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el || active) return;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(true);
            observer.disconnect();
          }
        }
      },
      { rootMargin: "300px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [active]);

  useEffect(() => {
    if (!active) return;
    let cancelled = false;
    loadRepoActivity()
      .then(({ repo, grid }) => {
        if (cancelled) return;
        setRepo(repo);
        setCommitGrid(grid);
      })
      .catch(() => {
      });
    return () => {
      cancelled = true;
    };
  }, [active]);

  return (
    <section
      ref={sectionRef}
      id="open-source"
      aria-labelledby="open-source-heading"
      className="relative scroll-mt-28 px-6 py-20 hidden sm:block"
    >
      <div className="max-w-6xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <p className="font-mono text-xs font-medium tracking-widest text-primary uppercase mb-5">
              Open source
            </p>

            <h2 id="open-source-heading" className="text-3xl sm:text-4xl font-bold text-foreground mb-6 text-balance">
              Free as in freedom,
              <br />
              not just free beer
            </h2>

            <p className="text-muted-foreground mb-8 text-pretty leading-relaxed">
              Strafe is AGPL-3.0 through and through: read it, run your own
              instance, improve it. If you offer a modified version to others,
              you share your changes. That keeps forks honest.
            </p>

            {repo && (
              <a
                href={repo.html_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex h-10 items-center justify-center gap-2 rounded-full bg-primary px-5 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary-hover"
              >
                <Github className="size-4" />
                View on GitHub
              </a>
            )}
          </div>

          <div className="relative p-8 rounded-2xl border border-border bg-card/50">
            <div className="absolute inset-0 rounded-2xl bg-linear-to-br from-primary/10 via-transparent to-transparent" />

            <div className="relative">
              <div className="flex items-start justify-between mb-6">
                <div className="flex items-center gap-3">
                  <Image width={48} height={48} src="/favicon.ico" alt="Strafe" className="size-12" />
                  <div>
                    <h3 className="font-semibold text-foreground">
                      {repo?.full_name ?? "loading..."}
                    </h3>
                    <p className="text-sm text-muted-foreground">
                      Main repository
                    </p>
                  </div>
                </div>

                {repo && (
                  <div className="flex items-center gap-4 text-muted-foreground">
                    <div className="flex items-center gap-1.5">
                      <Star className="size-4" />
                      <span className="text-sm">
                        {repo.stargazers_count.toLocaleString()}
                      </span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <GitFork className="size-4" />
                      <span className="text-sm">
                        {repo.forks_count.toLocaleString()}
                      </span>
                    </div>
                  </div>
                )}
              </div>

              <p className="text-muted-foreground mb-6 text-pretty">
                {repo?.description}
              </p>

              <div className="pt-6 border-t border-border">
                {repo && (
                  <div className="flex flex-wrap items-center justify-between gap-2 text-sm mb-4">
                    <span className="text-muted-foreground">
                      Last update: {formatDate(repo.updated_at)}
                    </span>
                    <span className="text-primary">
                      {repo.license?.name ?? ""}
                    </span>
                  </div>
                )}

                <div className="flex gap-[0.5%] overflow-hidden">
                  {commitGrid.map((col, i) => (
                    <div key={i} className="flex flex-col gap-1 flex-1">
                      {col.map((intensity, j) => {
                        let bg = "bg-muted";
                        if (intensity > 0.8) bg = "bg-primary";
                        else if (intensity > 0.6) bg = "bg-primary/70";
                        else if (intensity > 0.4) bg = "bg-primary/40";
                        else if (intensity > 0.2) bg = "bg-primary/20";
                        return (
                          <div
                            key={j}
                            className={`w-full aspect-square rounded-sm ${bg}`}
                          />
                        );
                      })}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
