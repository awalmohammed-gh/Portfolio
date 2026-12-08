import type { CSSProperties } from "react";
import ProjectCatalog from "@/components/projects/ProjectCatalog";
import ProjectIndexCard from "@/components/projects/ProjectIndexCard";
import styles from "@/components/projects/projects.module.css";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import { getContent, getPublishedProjects } from "@/lib/data/public";
import { fill } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const copy = await getContent("projects");
  return pageMetadata("/projects", copy.seo);
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ProjectsPage() {
  const [projects, copy] = await Promise.all([getPublishedProjects(), getContent("projects")]);
  const orderedProjects = [...projects.filter((project) => project.featured), ...projects.filter((project) => !project.featured)];
  const { eyebrow, title, description } = copy.header;
  const heading = title.lead || (title.highlight ? "" : "Projects");
  const showEyebrow = eyebrow && eyebrow.toLowerCase() !== heading.toLowerCase();

  const stats = [
    { value: pad(projects.length), label: "Projects" },
    { value: pad(projects.filter((project) => project.liveUrl).length), label: "Live demos" },
    { value: pad(new Set(projects.map((project) => project.category)).size), label: "Categories" },
  ].filter(({ value }) => value !== "00");

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className={styles.backdrop} />
        <Container className="grid gap-10 pt-12 pb-10 sm:pt-16 sm:pb-12 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end lg:gap-16 lg:pt-20 lg:pb-14">
          <header className="min-w-0">
            <p className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.pulse} />
              {showEyebrow ? eyebrow : "Selected work"}
            </p>
            <h1
              id="projects-heading"
              className="mt-6 text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.055em] text-balance text-fg wrap-anywhere"
            >
              {heading}
              {heading && title.highlight ? " " : ""}
              {title.highlight && <span className="text-gradient">{title.highlight}</span>}
              {projects.length > 0 && (
                <span className={styles.countMark} aria-label={`${projects.length} projects`}>
                  {pad(projects.length)}
                </span>
              )}
            </h1>
            {description && (
              <p className="mt-6 max-w-[54ch] text-base leading-relaxed text-pretty text-muted sm:text-lg">
                {fill(description, { count: projects.length })}
              </p>
            )}
          </header>

          {stats.length > 0 && (
            <dl className={`${styles.stats} lg:min-w-[26rem]`} style={{ "--cols": stats.length } as CSSProperties}>
              {stats.map(({ value, label }) => (
                <div key={label} className="flex min-w-0 flex-col-reverse">
                  <dt className="mt-1 text-xs text-muted sm:text-sm">{label}</dt>
                  <dd className="text-3xl font-bold tracking-[-0.04em] text-fg tabular-nums sm:text-4xl">{value}</dd>
                </div>
              ))}
            </dl>
          )}
        </Container>
      </section>

      <Container className="pb-4">
        <ProjectCatalog
          items={orderedProjects.map((project, index) => ({
            id: project.id,
            status: project.status,
            hasDemo: Boolean(project.liveUrl),
            searchText: [project.title, project.category, project.summary, ...project.technologies].join(" "),
            card: <ProjectIndexCard project={project} number={index + 1} />,
          }))}
        />
      </Container>

      <CallToAction compact singleAction title={copy.cta.title || undefined} description="" />
    </>
  );
}
