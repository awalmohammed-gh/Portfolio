import { LuArrowRight } from "react-icons/lu";
import ProjectIndexCard from "@/components/projects/ProjectIndexCard";
import projectStyles from "@/components/projects/projects.module.css";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import { getContent, getPublishedProjects } from "@/lib/data/public";
import { fill } from "@/lib/format";
import HomeSectionHeader from "./HomeSectionHeader";

/** The landing page shows at most this many projects: one spotlight, then a pair. */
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
    <section aria-labelledby="featured-projects" className="border-t border-line py-16 sm:py-24">
      <Container>
        <HomeSectionHeader
          id="featured-projects"
          index="01"
          label={copy.eyebrow && copy.eyebrow !== copy.title ? copy.eyebrow : "Work"}
          title={copy.title || "Selected work"}
          description={copy.description}
          action={
            <ButtonLink href="/projects" variant="secondary">
              {fill(copy.buttonLabel || "All projects", { count: projects.length })}
              <LuArrowRight aria-hidden="true" className="size-4 transition group-hover/button:translate-x-0.5" />
            </ButtonLink>
          }
        />

        <ul className={`${projectStyles.grid} mt-12`}>
          {featuredProjects.map((project, index) => (
            <li
              key={project.id}
              className={`reveal min-w-0 ${index === 0 || (index === featuredProjects.length - 1 && index % 2 === 1) ? projectStyles.wide : ""}`}
            >
              <ProjectIndexCard project={project} number={index + 1} headingLevel="h3" />
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
