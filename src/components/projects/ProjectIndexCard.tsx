import Link from "next/link";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import type { Project } from "@/types/project";
import { StatusTag } from "./ProjectMeta";
import ProjectVisual from "./ProjectVisual";

export default function ProjectIndexCard({ project }: { project: Project }) {
  const detailsHref = `/projects/${project.slug}`;

  return (
    <article id={project.slug} className="group flex h-full min-w-0 scroll-mt-24 flex-col rounded-2xl border border-line bg-surface/85 p-2 shadow-card transition hover:border-line-strong">
      <Link href={detailsHref} tabIndex={-1} aria-hidden="true">
        <ProjectVisual
          project={project}
          compact
          sizes="(min-width: 1320px) 610px, (min-width: 768px) 46vw, 92vw"
        />
      </Link>

      <div className="flex flex-1 flex-col gap-2 px-2.5 pt-3 pb-2">
        <div className="flex flex-wrap items-start justify-between gap-1.5">
          <h2 className="min-w-0 text-lg leading-tight font-bold tracking-tight text-fg [overflow-wrap:anywhere] sm:text-xl">
            {project.title}
          </h2>
          <StatusTag status={project.status} />
        </div>
        <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pb-0.5 text-sm font-semibold">
          <Link
            href={detailsHref}
            aria-label={`View case study for ${project.title}`}
            className="inline-flex min-h-8 items-center gap-1.5 rounded-sm text-accent transition hover:text-accent-hover"
          >
            View case study <LuArrowRight aria-hidden="true" className="size-4" />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo for ${project.title} (opens in a new tab)`}
              className="inline-flex min-h-8 items-center gap-1.5 rounded-sm text-muted transition hover:text-accent"
            >
              Live demo <LuArrowUpRight aria-hidden="true" className="size-3.5" />
            </a>
          )}
        </div>
      </div>
    </article>
  );
}
