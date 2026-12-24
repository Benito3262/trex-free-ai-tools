"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  FILTERS,
  GROUP_ORDER,
  type DirectoryStats,
  type FilterChip,
  type PreviewPayload,
  type PreviewTeaser,
  type Tool,
  type ToolsPayload,
} from "@/lib/types";

const FOLLOW_URL = "https://x.com/intent/follow?screen_name=Trextxxy";
const PROFILE_URL = "https://x.com/Trextxxy";
const FOLLOW_STORAGE_KEY = "trex_followed_trextxxy";

const FALLBACK_STATS: DirectoryStats = {
  tools: 58,
  local: 36,
  video: 26,
  free: 40,
};

const FALLBACK_TEASERS: PreviewTeaser[] = Array.from({ length: 12 }, (_, index) => ({
  id: index + 1,
  kind: "Locked tool",
  group: "Preview",
  badges: ["18+"],
  tone: (["emerald", "cyan", "violet"] as const)[index % 3],
}));

type ViewState = "booting" | "locked" | "verifying" | "unlocked";

function matchesFilter(tool: Tool, filter: FilterChip): boolean {
  switch (filter) {
    case "All":
      return true;
    case "Video":
      return tool.tags.includes("video");
    case "Image":
      return tool.tags.includes("image");
    case "Local":
      return tool.tags.includes("local");
    case "Online":
      return tool.tags.includes("online");
    case "Free":
      return tool.badges.includes("Free");
    case "LLM":
      return tool.tags.includes("llm");
    default:
      return true;
  }
}

function matchesQuery(tool: Tool, query: string): boolean {
  if (!query) {
    return true;
  }

  const haystack = [
    tool.name,
    tool.desc,
    tool.domain,
    tool.group,
    tool.kind,
    ...tool.badges,
    ...tool.tags,
  ]
    .join(" ")
    .toLowerCase();

  return haystack.includes(query);
}

export function DirectoryApp() {
  const [view, setView] = useState<ViewState>("booting");
  const [stats, setStats] = useState<DirectoryStats>(FALLBACK_STATS);
  const [teasers, setTeasers] = useState<PreviewTeaser[]>(FALLBACK_TEASERS);
  const [tools, setTools] = useState<Tool[]>([]);
  const [followed, setFollowed] = useState(false);
  const [followWaiting, setFollowWaiting] = useState(false);
  const [postUrl, setPostUrl] = useState("");
  const [pasteHint, setPasteHint] = useState("");
  const [error, setError] = useState("");
  const [query, setQuery] = useState("");
  const [filter, setFilter] = useState<FilterChip>("All");
  const followTimers = useRef<number[]>([]);

  useEffect(() => {
    let cancelled = false;

    async function boot() {
      const stored = window.localStorage.getItem(FOLLOW_STORAGE_KEY) === "1";
      if (!cancelled) {
        setFollowed(stored);
      }

      try {
        const unlocked = await fetch("/api/tools", { credentials: "include" });
        if (unlocked.ok) {
          const payload = (await unlocked.json()) as ToolsPayload;
          if (!cancelled) {
            setTools(payload.tools);
            setStats(payload.stats);
            setView("unlocked");
          }
          return;
        }
      } catch {
        // Fall through to the locked preview.
      }

      try {
        const preview = await fetch("/api/preview");
        if (preview.ok) {
          const payload = (await preview.json()) as PreviewPayload;
          if (!cancelled) {
            setStats(payload.stats);
            setTeasers(payload.teasers);
          }
        }
      } catch {
        // Keep fallback teasers.
      }

      if (!cancelled) {
        setView("locked");
      }
    }

    void boot();

    return () => {
      cancelled = true;
      followTimers.current.forEach((id) => window.clearTimeout(id));
    };
  }, []);

  const visibleTools = useMemo(() => {
    const needle = query.trim().toLowerCase();
    return tools.filter(
      (tool) => matchesFilter(tool, filter) && matchesQuery(tool, needle),
    );
  }, [tools, filter, query]);

  const groupedTools = useMemo(() => {
    return GROUP_ORDER.map((group) => ({
      group,
      items: visibleTools.filter((tool) => tool.group === group),
    })).filter((section) => section.items.length > 0);
  }, [visibleTools]);

  function completeFollow() {
    followTimers.current.forEach((id) => window.clearTimeout(id));
    followTimers.current = [];
    window.localStorage.setItem(FOLLOW_STORAGE_KEY, "1");
    setFollowed(true);
    setFollowWaiting(false);
  }

  function startFollow() {
    window.open(FOLLOW_URL, "_blank", "noopener,noreferrer");
    if (followed) {
      return;
    }

    setFollowWaiting(true);
    const fallback = window.setTimeout(() => completeFollow(), 2500);
    followTimers.current.push(fallback);

    const onReturn = () => {
      if (document.visibilityState === "hidden") {
        return;
      }
      const resume = window.setTimeout(() => completeFollow(), 900);
      followTimers.current.push(resume);
    };

    window.addEventListener("focus", onReturn, { once: true });
    document.addEventListener("visibilitychange", onReturn, { once: true });
  }

  async function pasteFromClipboard() {
    setPasteHint("");
    try {
      const text = await navigator.clipboard.readText();
      if (text) {
        setPostUrl(text.trim());
      }
    } catch {
      setPasteHint("Clipboard access is blocked. Paste the link into the field.");
    }
  }

  async function verifyAndUnlock() {
    setError("");
    setView("verifying");

    try {
      const response = await fetch("/api/unlock", {
        method: "POST",
        credentials: "include",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ postUrl, followed }),
      });
      const payload = (await response.json()) as ToolsPayload & {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.tools) {
        setView("locked");
        setError(payload.error ?? "Could not verify that post link.");
        return;
      }

      await new Promise((resolve) => window.setTimeout(resolve, 900));
      setTools(payload.tools);
      setStats(payload.stats);
      setView("unlocked");
    } catch {
      setView("locked");
      setError("Network error while verifying. Try again.");
    }
  }

  function applyStatFilter(next: FilterChip) {
    if (view !== "unlocked") {
      return;
    }
    setFilter(next);
    document.getElementById("directory")?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="page-shell">
      <header className="topbar">
        <div className="wrap topbar-inner">
          <a className="brand-pill" href={PROFILE_URL} target="_blank" rel="noopener noreferrer">
            <span className="brand-mark">T</span>
            <span className="brand-copy">
              <strong>Trex</strong>
              <span>@Trextxxy</span>
            </span>
          </a>
          <a
            className="btn btn-follow"
            href={FOLLOW_URL}
            target="_blank"
            rel="noopener noreferrer"
          >
            Follow on X
          </a>
        </div>
      </header>

      <main className="wrap">
        <section className="hero">
          <div className="eyebrow">Flagship directory · 18+</div>
          <h1>
            58 Free AI Image & Video Tools — Curated by <span>@Trextxxy</span>
          </h1>
          <p className="lead">
            Image models, video models, local apps, and web generators in one
            list. Follow @Trextxxy, paste any post link, and the full directory
            opens from the server.
          </p>
          <div className="stat-row">
            <button className="stat-pill" type="button" onClick={() => applyStatFilter("All")}>
              <strong>{stats.tools}</strong> Tools
            </button>
            <button className="stat-pill" type="button" onClick={() => applyStatFilter("Local")}>
              <strong>{stats.local}</strong> Run Locally
            </button>
            <button className="stat-pill" type="button" onClick={() => applyStatFilter("Video")}>
              <strong>{stats.video}</strong> Video
            </button>
            <button className="stat-pill" type="button" onClick={() => applyStatFilter("Free")}>
              <strong>{stats.free}</strong> Completely Free
            </button>
          </div>
        </section>

        {view !== "unlocked" ? (
          <section className="locked-stage" aria-live="polite">
            <div className="preview-grid">
              {teasers.map((teaser) => (
                <article
                  key={teaser.id}
                  className="preview-card"
                  data-tone={teaser.tone}
                  aria-hidden="true"
                >
                  <div className="preview-kicker">{teaser.group}</div>
                  <h2 className="preview-title">{teaser.kind}</h2>
                  <div className="preview-lines">
                    <i />
                    <i />
                    <i />
                  </div>
                </article>
              ))}
            </div>

            <div className="unlock-overlay">
              <div className="unlock-card">
                {view === "verifying" ? (
                  <div className="verify-state">
                    <div className="scan-ring" />
                    <div className="scan-bars">
                      <span />
                      <span />
                      <span />
                    </div>
                    <h2>Verifying unlock</h2>
                    <p>Checking the follow step and matching your @Trextxxy post link.</p>
                  </div>
                ) : (
                  <>
                    <div className="progress">
                      <div
                        className="progress-step"
                        data-active={!followed}
                        data-done={followed}
                      >
                        <span className="progress-index">{followed ? "✓" : "1"}</span>
                        Follow
                      </div>
                      <div className="progress-rule" />
                      <div
                        className="progress-step"
                        data-active={followed}
                        data-done={false}
                      >
                        <span className="progress-index">2</span>
                        Post link
                      </div>
                    </div>

                    <h2>Unlock the full directory</h2>
                    <p>
                      Two quick steps. The 58-tool list stays on the server until
                      verification succeeds.
                    </p>

                    <div className="step-block">
                      <div className="step-label">Step 1: Follow @Trextxxy on X</div>
                      <button className="btn btn-primary" type="button" onClick={startFollow}>
                        {followed ? "Followed @Trextxxy" : "Follow @Trextxxy on X"}
                      </button>
                      <p className="hint">
                        {followed
                          ? "Step 2 is ready."
                          : followWaiting
                            ? "Opening X. Step 2 unlocks in a moment."
                            : "Opens X in a new tab."}
                      </p>
                    </div>

                    <div className="step-block" data-locked={!followed}>
                      <div className="step-label">Step 2: Paste any @Trextxxy post link</div>
                      <div className="paste-row">
                        <input
                          value={postUrl}
                          onChange={(event) => setPostUrl(event.target.value)}
                          placeholder="https://x.com/Trextxxy/status/..."
                          disabled={!followed}
                          inputMode="url"
                          autoCapitalize="off"
                          autoCorrect="off"
                          spellCheck={false}
                        />
                        <button
                          className="btn btn-ghost"
                          type="button"
                          onClick={() => void pasteFromClipboard()}
                          disabled={!followed}
                        >
                          Paste
                        </button>
                      </div>
                      {pasteHint ? <p className="hint">{pasteHint}</p> : null}
                    </div>

                    {error ? <p className="error">{error}</p> : null}

                    <button
                      className="btn btn-primary"
                      type="button"
                      onClick={() => void verifyAndUnlock()}
                      disabled={!followed || postUrl.trim().length === 0 || view === "booting"}
                    >
                      Verify & Unlock Tools
                    </button>
                  </>
                )}
              </div>
            </div>
          </section>
        ) : (
          <section className="directory" id="directory">
            <div className="search-panel">
              <input
                className="search-input"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search 58 tools — e.g. Wan, ComfyUI, Flux..."
              />
              <div className="search-meta">
                <span>{visibleTools.length} shown</span>
                <span>Grouped by category</span>
              </div>
              <div className="chip-row">
                {FILTERS.map((chip) => (
                  <button
                    key={chip}
                    className="chip"
                    type="button"
                    data-active={filter === chip}
                    onClick={() => setFilter(chip)}
                  >
                    {chip}
                  </button>
                ))}
              </div>
            </div>

            {groupedTools.length === 0 ? (
              <div className="empty-state">No tools match that search.</div>
            ) : (
              groupedTools.map((section) => (
                <section className="group-block" key={section.group}>
                  <div className="group-head">
                    <div>
                      <div className="group-kicker">Category</div>
                      <h2>{section.group}</h2>
                    </div>
                    <span>{section.items.length}</span>
                  </div>
                  <div className="tool-grid">
                    {section.items.map((tool) => (
                      <article className="tool-card" key={tool.n}>
                        <div className="tool-kicker">
                          {String(tool.n).padStart(2, "0")} · {tool.kind}
                        </div>
                        <h3 className="tool-title">{tool.name}</h3>
                        <div className="tool-domain">{tool.domain}</div>
                        <p className="tool-desc">{tool.desc}</p>
                        <div className="badge-row">
                          {tool.badges.map((badge) => (
                            <span className="badge" key={badge}>
                              {badge}
                            </span>
                          ))}
                        </div>
                        <a
                          className="tool-open"
                          href={tool.url}
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          Open ↗
                        </a>
                      </article>
                    ))}
                  </div>
                </section>
              ))
            )}
          </section>
        )}

        <footer className="site-footer">
          <span className="age-badge">18+</span>
          <span>Curated by Trex (@Trextxxy) · Follow on X for more AI tools</span>
        </footer>
      </main>
    </div>
  );
}
