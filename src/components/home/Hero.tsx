import Image from "next/image";
import Link from "next/link";
import { LuArrowRight, LuArrowUpRight, LuFolder, LuGraduationCap, LuLayers3 } from "react-icons/lu";
import ButtonLink from "@/components/ui/ButtonLink";
import { getContent, getEducation, getPublishedProjects, getSkillGroups } from "@/lib/data/public";
import styles from "./Hero.module.css";

// Trace the browser, server, code, and database connections in the artwork's view box.
const connectionPaths = [
  "M 272 328 V 369 Q 271 385 290 397 L 382 448",
  "M 935 338 L 932 373 Q 930 386 911 397 L 815 453",
  "M 302 731 Q 328 735 356 719 L 492 640",
  "M 803 729 L 710 673 Q 699 667 698 645",
];

export default async function Hero() {
  const [hero, projects, education, skillGroups] = await Promise.all([
    getContent("hero"),
    getPublishedProjects(),
    getEducation(),
    getSkillGroups(),
  ]);
  const qualification = education[0];
  const visibleSkills = new Set(skillGroups.flatMap(({ skills }) => skills.map(({ name }) => name)));
  const coreTools = hero.coreStack.filter((name) => visibleSkills.has(name)).slice(0, 5);

  return (
    <section aria-labelledby="hero-heading" className={styles.hero}>
      <div aria-hidden="true" className={styles.backdrop} />
      <div className={styles.heroGrid}>
        <div className={styles.copy}>
          {hero.badge && (
            <p className={styles.badge}>
              <span aria-hidden="true" className={styles.pulse} />
              {hero.badge}
            </p>
          )}

          <h1 id="hero-heading" className={styles.heading}>
            {hero.heading.lead}{" "}
            <span className={`${styles.highlight} text-gradient`}>{hero.heading.highlight}</span>
          </h1>

          {hero.intro && (
            <p className={styles.intro}>{hero.intro}</p>
          )}
          {hero.description && (
            <p className={styles.description}>{hero.description}</p>
          )}

          <div className={styles.actions}>
            {hero.primaryCta.label && hero.primaryCta.href && (
              <ButtonLink href={hero.primaryCta.href}>
                {hero.primaryCta.label}
                <LuArrowRight aria-hidden="true" className="size-4 transition group-hover/button:translate-x-0.5" />
              </ButtonLink>
            )}
            {hero.secondaryCta.label && hero.secondaryCta.href && (
              <ButtonLink href={hero.secondaryCta.href} variant="secondary" className={styles.secondaryCta}>
                {hero.secondaryCta.label}
              </ButtonLink>
            )}
          </div>
        </div>

        <div className={`${styles.illustration} ${styles.stage}`} data-hero-illustration aria-hidden="true">
          <span className={styles.orbit} />
          <span className={styles.orbit} />
          <span className={`${styles.chip} ${styles.chipBuild}`}>
            <span className={styles.dot} />
            build <i>passed</i>
          </span>
          <span className={`${styles.chip} ${styles.chipRequest}`}>
            <b>GET</b> /api/projects <i>200</i>
          </span>
          <Image
            src="/images/hero-software-illustration.webp"
            alt=""
            width={1200}
            height={900}
            sizes="(min-width: 1280px) 650px, (min-width: 832px) 51vw, 92vw"
            preload
            className="h-auto w-full"
          />
          <svg
            className={styles.connectionEffect}
            viewBox="0 0 1200 900"
            aria-hidden="true"
            focusable="false"
          >
            {connectionPaths.map((path) => (
              <path key={path} className={styles.connectionPulse} d={path} pathLength={100} />
            ))}
            <ellipse className={styles.coreGlow} cx="598" cy="490" rx="105" ry="78" />
          </svg>
        </div>
      </div>

      <ul className={styles.details}>
        <li>
          <Link href="/projects" className={styles.detail}>
            <span className={styles.detailIcon}><LuFolder aria-hidden="true" /></span>
            <span>
              <strong>{String(projects.length).padStart(2, "0")} projects</strong>
              <span>{hero.projectsCardCaption || "Portfolio projects"}</span>
            </span>
            <LuArrowUpRight aria-hidden="true" className={`${styles.detailArrow} size-4`} />
          </Link>
        </li>
        {qualification && (
          <li>
            <Link href="/about#education" className={styles.detail}>
              <span className={styles.detailIcon}><LuGraduationCap aria-hidden="true" /></span>
              <span>
                <strong>{qualification.qualification.title}</strong>
                <span>{qualification.institution}</span>
              </span>
              <LuArrowUpRight aria-hidden="true" className={`${styles.detailArrow} size-4`} />
            </Link>
          </li>
        )}
        {coreTools.length > 0 && (
          <li>
            <div className={styles.detail}>
              <span className={styles.detailIcon}><LuLayers3 aria-hidden="true" /></span>
              <span>
                <strong>{hero.coreStackTitle || "Core tools"}</strong>
                <span>{coreTools.join(", ")}</span>
              </span>
            </div>
          </li>
        )}
      </ul>
    </section>
  );
}
