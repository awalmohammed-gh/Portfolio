import Link from "next/link";
import { LuArrowRight } from "react-icons/lu";
import Icon from "@/components/ui/Icon";
import type { Project } from "@/types/project";
import { StatusTag } from "./ProjectMeta";
import ProjectLinks from "./ProjectLinks";
import ProjectVisual from "./ProjectVisual";

/** Compact, equal-height card for project grids. */
export default function ProjectCard({ project }: { project: Project }) {
  const detailsHref = `/projects/${project.slug}`;

  return (
    <article className="group reveal flex h-full flex-col rounded-2xl border border-line bg-surface/85 p-3 shadow-card transition hover:border-line-strong">
      <Link href={detailsHref} tabIndex={-1} aria-hidden="true">
        <ProjectVisual
          project={project}
          compact
          sizes="(min-width: 1320px) 410px, (min-width: 1024px) 31vw, (min-width: 768px) 46vw, 92vw"
        />
      </Link>

      <div className="flex flex-1 flex-col px-2 pt-3 pb-2 sm:px-3">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-[0.68rem] font-semibold tracking-[0.1em] text-accent uppercase">
            {project.category}
          </p>
          <StatusTag status={project.status} />
        </div>

        <h3 className="mt-1 text-xl leading-tight font-bold tracking-tight text-fg sm:text-2xl">
          <Link href={detailsHref} className="rounded-md hover:text-accent">
            {project.title}
          </Link>
        </h3>
        <p className="mt-2 text-sm leading-snug text-muted sm:text-[0.95rem]">{project.summary}</p>

        {project.roles.length > 0 && (
          <ul className="mt-2.5 flex flex-wrap gap-1.5" aria-label="User roles">
            {project.roles.map(({ name, icon }) => (
              <li
                key={name}
                className="inline-flex items-center gap-1 rounded-full bg-accent-soft px-2.5 py-1 text-xs text-fg"
              >
                <Icon name={icon} aria-hidden="true" className="size-3.5 text-accent" />
                {name}
              </li>
            ))}
          </ul>
        )}

        <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3 [&_a]:rounded-xl">
          <ProjectLinks project={project} />
          <Link
            href={detailsHref}
            className="group/details inline-flex items-center gap-1.5 text-sm font-medium text-muted transition hover:text-fg"
          >
            Details
            <LuArrowRight
              aria-hidden="true"
              className="size-4 transition group-hover/details:translate-x-0.5"
            />
            <span className="sr-only">: {project.title}</span>
          </Link>
        </div>
      </div>
    </article>
  );
}
