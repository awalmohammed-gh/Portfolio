import type { CSSProperties } from "react";
import Container from "@/components/ui/Container";
import SkillIcon from "@/components/ui/SkillIcon";
import { getSkillGroups } from "@/lib/data/public";
import styles from "./TechStack.module.css";
import TechStackMotion from "./TechStackMotion";

export default async function TechStack() {
  const skills = (await getSkillGroups()).flatMap((group) => group.skills);
  if (skills.length === 0) return null;

  return (
    <section aria-labelledby="tech-stack-heading" className="pt-12 sm:pt-16">
      <Container>
        <h2 id="tech-stack-heading" className={styles.heading}>
          Technologies I work with
        </h2>
        <TechStackMotion>
          <div className={styles.board}>
            <div className={styles.rail} aria-hidden="true" />
            <ul className={styles.list}>
              {skills.map((skill, index) => (
                <li
                  key={skill.id}
                  className={styles.chip}
                  style={{ "--signal-delay": `${(index / Math.max(1, skills.length - 1)) * 2.4}s` } as CSSProperties}
                >
                  <span className={styles.icon}>
                    <SkillIcon skill={skill} className="size-4" />
                  </span>
                  <span className={styles.name}>{skill.name}</span>
                </li>
              ))}
            </ul>
          </div>
        </TechStackMotion>
      </Container>
    </section>
  );
}
