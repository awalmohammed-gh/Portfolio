import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import { FaGithub } from "react-icons/fa6";
import Icon from "@/components/ui/Icon";
import type { Project } from "@/types/project";
import { StatusTag } from "./ProjectMeta";
import styles from "./projects.module.css";

const visibleTech = 4;

/**
 * A catalogue card: a tinted stage with the screenshot in a browser frame, then
 * the project's number, category, title and links. The case-study link covers
 * the whole card. On wide rows the card lays itself out side by side.
 */
export default function ProjectIndexCard({
  project,
  number,
  headingLevel = "h2",
}: {
  project: Project;
  number: number;
  /** h2 on the Projects page; h3 where the cards sit under a section heading. */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const { slug, title, category, summary, technologies, status, tint, coverImage, liveUrl, githubUrl } = project;
  const extraTech = technologies.length - visibleTech;

  return (
    <article id={slug} data-tint={tint} className={`${styles.card} group scroll-mt-40`}>
      <div className={styles.inner}>
        <div className={styles.media} aria-hidden="true">
          <span className={styles.open}>
            <LuArrowUpRight className="size-5" />
          </span>
          <div className={styles.window}>
            <div className={styles.windowBar}>
              <span />
              <span />
              <span />
              <span className={styles.address} />
            </div>
            <div className={styles.shot}>
              {coverImage ? (
                <Image
                  src={coverImage.url}
                  alt=""
                  fill
                  sizes="(min-width: 1320px) 760px, (min-width: 768px) 50vw, 92vw"
                  className="object-cover object-center"
                />
              ) : (
                <div className={styles.placeholder}>
                  <span className={styles.placeholderIcon}>
                    <Icon name={project.icon} className="size-7" />
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className={styles.body}>
          <div className="flex items-center justify-between gap-3">
            <p className="flex min-w-0 items-center gap-2.5">
              <span className={styles.number}>{String(number).padStart(2, "0")}</span>
              <span aria-hidden="true" className="h-px w-5 bg-line-strong" />
              <span className={`${styles.category} truncate`}>{category}</span>
            </p>
            <span className={styles.status}>
              <StatusTag status={status} />
            </span>
          </div>

          <Heading className={`${styles.title} mt-4 text-2xl leading-[1.1] font-bold tracking-[-0.035em] text-balance text-fg wrap-anywhere sm:text-[1.75rem]`}>
            {title}
          </Heading>
          {summary && <p className={`${styles.summary} mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]`}>{summary}</p>}

          {technologies.length > 0 && (
            <ul className={`${styles.chips} mt-5`} aria-label="Technologies used">
              {technologies.slice(0, visibleTech).map((tech) => (
                <li key={tech}>{tech}</li>
              ))}
              {extraTech > 0 && <li>+{extraTech}</li>}
            </ul>
          )}

          <div className={styles.footer}>
            <Link href={`/projects/${slug}`} className={styles.cover}>
              View case study
              <span className={styles.coverArrow} aria-hidden="true">
                <LuArrowRight className="size-3.5" />
              </span>
              <span className="sr-only">: {title}</span>
            </Link>
            {liveUrl && (
              <a href={liveUrl} target="_blank" rel="noopener noreferrer" className={styles.extLink}>
                Live demo
                <LuArrowUpRight aria-hidden="true" className="size-3.5" />
                <span className="sr-only"> for {title} (opens in a new tab)</span>
              </a>
            )}
            {githubUrl && (
              <a href={githubUrl} target="_blank" rel="noopener noreferrer" className={`${styles.extLink} ml-auto`}>
                <FaGithub aria-hidden="true" className="size-4" />
                <span className="sr-only">Source code for {title} on GitHub (opens in a new tab)</span>
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
