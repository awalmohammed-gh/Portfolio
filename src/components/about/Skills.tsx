import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SkillIcon from "@/components/ui/SkillIcon";
import { getContent, getSkillGroups } from "@/lib/data/public";
import SectionLabel, { sectionTitle } from "./SectionLabel";
import styles from "./about.module.css";

/** Bento widths on large screens: wide, narrow, narrow, wide, and so on. */
const spans = ["lg:col-span-4", "lg:col-span-2", "lg:col-span-2", "lg:col-span-4"];

export default async function Skills({ index }: { index: string }) {
  const [copy, skillGroups] = await Promise.all([getContent("skills"), getSkillGroups()]);
  const groups = skillGroups.filter((group) => group.skills.length > 0);
  if (groups.length === 0) return null;

  return (
    <section aria-labelledby="skills" className="border-t border-line py-16 sm:py-24">
      <Container>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
          <div>
            <SectionLabel index={index}>Toolkit</SectionLabel>
            <h2 id="skills" className={sectionTitle}>
              {copy.title || "Technologies I work with"}
            </h2>
          </div>
          {copy.description && (
            <p className="max-w-[52ch] text-base leading-relaxed text-pretty text-muted sm:text-lg lg:justify-self-end">
              {copy.description}
            </p>
          )}
        </div>

        <div className="mt-12 grid gap-4 md:grid-cols-2 lg:grid-cols-6">
          {groups.map(({ id, title, description, icon, skills }, i) => (
            <article
              key={id}
              className={`${styles.toolCard} reveal ${groups.length % 2 === 1 && i === groups.length - 1 ? "md:col-span-2 lg:col-span-6" : spans[i % spans.length]}`}
            >
              <div className="flex items-center gap-3.5">
                <span className={styles.groupIcon}>
                  <Icon name={icon} aria-hidden="true" className="size-5" />
                </span>
                <h3 className="text-lg leading-tight font-bold tracking-[-0.02em] text-fg sm:text-xl">{title}</h3>
                <span className={styles.count} aria-label={`${skills.length} technologies`}>
                  {String(skills.length).padStart(2, "0")}
                </span>
              </div>
              {description && <p className="mt-3 text-sm leading-relaxed text-muted">{description}</p>}
              <ul className={`${styles.tools} mt-5`}>
                {skills.map((skill) => (
                  <li key={skill.id} className={styles.tool}>
                    <span className={styles.toolIcon}>
                      <SkillIcon skill={skill} className="size-4" />
                    </span>
                    <span className="min-w-0 wrap-break-word">{skill.name}</span>
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
