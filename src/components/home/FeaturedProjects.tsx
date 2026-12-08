import { LuArrowRight } from "react-icons/lu";
import ProjectCard from "@/components/projects/ProjectCard";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getContent, getPublishedProjects } from "@/lib/data/public";
import { fill } from "@/lib/format";

/** The landing page shows at most this many projects, one row on desktop. */
const LANDING_PROJECT_COUNT = 3;

export default async function FeaturedProjects() {
  const [projects, home] = await Promise.all([getPublishedProjects(), getContent("home")]);
  // Featured projects first, then fill any remaining slots with other published work.
  const featuredProjects = [
    ...projects.filter((p) => p.featured),
    ...projects.filter((p) => !p.featured),
  ].slice(0, LANDING_PROJECT_COUNT);
  const copy = home.featuredProjects;

  if (featuredProjects.length === 0) return null;

  return (
    <section aria-labelledby="featured-projects" className="pt-12 sm:pt-16">
      <Container>
        <div className="flex flex-wrap items-start justify-between gap-x-6 gap-y-3 md:flex-nowrap md:items-center">
          <SectionHeading
            id="featured-projects"
            compact
            title={copy.title}
            description={copy.description}
          />
          <ButtonLink href="/projects" variant="secondary" size="sm" className="reveal">
            {fill(copy.buttonLabel || "All projects", { count: projects.length })}
            <LuArrowRight
              aria-hidden="true"
              className="size-4 transition group-hover/button:translate-x-0.5"
            />
          </ButtonLink>
        </div>

        <div className="reveal-stagger mt-7 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </Container>
    </section>
  );
}
