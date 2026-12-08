import ProjectCatalog from "@/components/projects/ProjectCatalog";
import ProjectIndexCard from "@/components/projects/ProjectIndexCard";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import { getContent, getPublishedProjects } from "@/lib/data/public";
import { fill } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const copy = await getContent("projects");
  return pageMetadata("/projects", copy.seo);
}

export default async function ProjectsPage() {
  const [projects, copy] = await Promise.all([getPublishedProjects(), getContent("projects")]);
  const orderedProjects = [...projects.filter((project) => project.featured), ...projects.filter((project) => !project.featured)];
  const { eyebrow, title, description } = copy.header;
  const heading = title.lead || (title.highlight ? "" : "Projects");
  const showEyebrow = eyebrow && eyebrow.toLowerCase() !== heading.toLowerCase();

  return (
    <>
      <Container className="pt-9 sm:pt-12">
        <header className="mb-6 sm:mb-7">
          {showEyebrow && <p className="mb-2 text-xs font-bold tracking-widest text-accent uppercase">{eyebrow}</p>}
          <h1 id="projects-heading" className="text-4xl leading-tight font-extrabold tracking-[-0.06em] text-balance text-fg sm:text-[3.5rem]">
            {heading}{heading && title.highlight ? " " : ""}
            {title.highlight && <span className="text-accent">{title.highlight}</span>}
          </h1>
          {description && (
            <p className="mt-1.5 max-w-3xl text-sm leading-relaxed text-pretty text-muted sm:text-base">
              {fill(description, { count: projects.length })}
            </p>
          )}
        </header>
        <ProjectCatalog items={orderedProjects.map((project) => ({
          id: project.id,
          status: project.status,
          hasDemo: Boolean(project.liveUrl),
          searchText: [project.title, project.category, project.summary, ...project.technologies].join(" "),
          card: <ProjectIndexCard project={project} />,
        }))} />
      </Container>

      <CallToAction compact singleAction title={copy.cta.title || undefined} description="" />
    </>
  );
}
