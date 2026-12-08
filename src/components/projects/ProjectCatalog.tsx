"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { LuSearch, LuSearchX } from "react-icons/lu";
import type { ProjectStatus } from "@/types/project";
import styles from "./projects.module.css";

type CatalogItem = {
  id: string;
  status: ProjectStatus;
  hasDemo: boolean;
  searchText: string;
  card: ReactNode;
};

const filters = [
  { value: "all", label: "All", test: () => true },
  { value: "demo", label: "Live demos", test: (item: CatalogItem) => item.hasDemo },
  { value: "completed", label: "Completed", test: (item: CatalogItem) => item.status === "Completed" },
] as const;

type Filter = (typeof filters)[number]["value"];

function normalizeSearch(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[\p{M}\p{Pd}]/gu, "").trim();
}

const pad = (n: number) => String(n).padStart(2, "0");

/**
 * Spotlight rhythm: the first card spans the row, then pairs; if the pairs
 * would leave one card alone, the last card spans the row too.
 */
function isWide(index: number, total: number) {
  return index === 0 || (index === total - 1 && (total - 1) % 2 === 1);
}

export default function ProjectCatalog({ items }: { items: CatalogItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const searchRef = useRef<HTMLInputElement>(null);

  // "/" jumps to the search box, as on many developer sites.
  useEffect(() => {
    function onKey(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) return;
      const target = event.target as HTMLElement | null;
      if (target?.closest("input, textarea, select, [contenteditable='true']")) return;
      event.preventDefault();
      searchRef.current?.focus();
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  if (items.length === 0) {
    return (
      <div className={styles.empty}>
        <p className="font-semibold text-fg">No published projects yet.</p>
      </div>
    );
  }

  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const matchesQuery = (item: CatalogItem) => {
    const text = normalizeSearch(item.searchText);
    return terms.every((term) => text.includes(term));
  };
  const activeTest = filters.find(({ value }) => value === filter)?.test ?? (() => true);
  const visibleItems = items.filter((item) => activeTest(item) && matchesQuery(item));

  function reset() {
    setQuery("");
    setFilter("all");
    searchRef.current?.focus();
  }

  return (
    <section aria-labelledby="projects-heading">
      <div className={styles.toolbar}>
        <div role="group" aria-label="Filter projects" className={styles.segments}>
          {filters.map(({ value, label, test }) => (
            <button
              key={value}
              type="button"
              aria-pressed={value === filter}
              onClick={() => setFilter(value)}
              className={styles.segment}
            >
              {label}
              <span className={styles.segmentCount} aria-hidden="true">
                {pad(items.filter((item) => test(item) && matchesQuery(item)).length)}
              </span>
            </button>
          ))}
        </div>

        <label className={styles.search}>
          <span className="sr-only">Search projects</span>
          <LuSearch aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
          <input
            ref={searchRef}
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            onKeyDown={(event) => {
              if (event.key === "Escape") setQuery("");
            }}
            placeholder="Search by name, type or tech"
            className="text-base sm:text-sm"
          />
          {!query && (
            <kbd className={styles.kbd} aria-hidden="true">
              /
            </kbd>
          )}
        </label>
      </div>

      <p role="status" className="mt-6 mb-5 flex items-center gap-3 font-mono text-xs text-subtle">
        <span>
          Showing <span className="text-fg">{pad(visibleItems.length)}</span> of {pad(items.length)}
          <span className="sr-only"> projects</span>
        </span>
        <span aria-hidden="true" className="h-px flex-1 bg-line" />
      </p>

      {visibleItems.length > 0 ? (
        <ul className={styles.grid}>
          {visibleItems.map(({ id, card }, index) => (
            <li key={id} className={`min-w-0 ${isWide(index, visibleItems.length) ? styles.wide : ""}`}>
              {card}
            </li>
          ))}
        </ul>
      ) : (
        <div className={styles.empty}>
          <span className="grid size-12 place-items-center rounded-2xl bg-accent-soft text-accent">
            <LuSearchX aria-hidden="true" className="size-5" />
          </span>
          <p className="text-lg font-semibold text-fg">Nothing matches that search.</p>
          <p className="max-w-sm text-sm text-muted">Try another word, or clear the search and filter to see every project.</p>
          <button
            type="button"
            onClick={reset}
            className="mt-2 cursor-pointer rounded-full border border-line px-4 py-2 text-sm font-semibold text-fg transition hover:border-accent hover:text-accent"
          >
            Show all projects
          </button>
        </div>
      )}
    </section>
  );
}
