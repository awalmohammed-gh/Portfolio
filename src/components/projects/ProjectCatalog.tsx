"use client";

import { useState, type ReactNode } from "react";
import { LuSearch } from "react-icons/lu";
import type { ProjectStatus } from "@/types/project";

const filters = [
  { value: "all", label: "All projects" },
  { value: "demo", label: "Live demos" },
  { value: "completed", label: "Completed" },
] as const;

type Filter = (typeof filters)[number]["value"];

type CatalogItem = {
  id: string;
  status: ProjectStatus;
  hasDemo: boolean;
  searchText: string;
  card: ReactNode;
};

function normalizeSearch(text: string) {
  return text.toLowerCase().normalize("NFKD").replace(/[\p{M}\p{Pd}]/gu, "").trim();
}

export default function ProjectCatalog({ items }: { items: CatalogItem[] }) {
  const [filter, setFilter] = useState<Filter>("all");
  const [query, setQuery] = useState("");
  const terms = normalizeSearch(query).split(/\s+/).filter(Boolean);
  const visibleItems = items.filter((item) => {
    if (filter === "demo" && !item.hasDemo) return false;
    if (filter === "completed" && item.status !== "Completed") return false;
    const searchText = normalizeSearch(item.searchText);
    return terms.every((term) => searchText.includes(term));
  });

  if (items.length === 0) {
    return <p className="rounded-2xl border border-line bg-surface p-6 text-muted">No published projects yet.</p>;
  }

  return (
    <section aria-labelledby="projects-heading">
      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div role="group" aria-label="Filter projects" className="flex flex-wrap gap-2">
          {filters.map(({ value, label }) => {
            const active = value === filter;
            return (
              <button
                key={value}
                type="button"
                aria-pressed={active}
                onClick={() => setFilter(value)}
                className={`min-h-10 cursor-pointer rounded-full border px-3.5 py-2 text-sm font-semibold transition sm:px-4 ${active
                  ? "border-accent bg-accent text-accent-fg"
                  : "border-line bg-surface/60 text-fg hover:border-line-strong"}`}
              >
                {label}
              </button>
            );
          })}
        </div>

        <label className="relative block w-full sm:max-w-xs">
          <span className="sr-only">Search projects</span>
          <LuSearch aria-hidden="true" className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-subtle" />
          <input
            type="search"
            value={query}
            onChange={(event) => setQuery(event.target.value)}
            placeholder="Search projects"
            className="h-11 w-full rounded-xl border border-line bg-surface/75 pr-3 pl-10 text-base text-fg placeholder:text-subtle sm:text-sm"
          />
        </label>
      </div>

      <p role="status" className="sr-only">
        {visibleItems.length} {visibleItems.length === 1 ? "project" : "projects"} found
      </p>
      {visibleItems.length > 0 ? (
        <ul className="grid gap-4 md:grid-cols-2">
          {visibleItems.map(({ id, card }) => <li key={id} className="min-w-0">{card}</li>)}
        </ul>
      ) : (
        <div className="rounded-2xl border border-line bg-surface px-6 py-8 text-center">
          <p className="font-semibold text-fg">No projects match your search or filter.</p>
          <button
            type="button"
            onClick={() => { setQuery(""); setFilter("all"); }}
            className="mt-3 cursor-pointer rounded-sm text-sm font-semibold text-accent hover:underline"
          >
            Show all projects
          </button>
        </div>
      )}
    </section>
  );
}
