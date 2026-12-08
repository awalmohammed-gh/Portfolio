import Container from "@/components/ui/Container";
import SkillIcon from "@/components/ui/SkillIcon";
import { getSkillGroups } from "@/lib/data/public";
import type { Skill } from "@/types/content";
import { arrangeStack, describeStack } from "./stack-diagram";
import styles from "./TechStack.module.css";
import TechStackMotion from "./TechStackMotion";

function Chip({ skill, node, wide }: { skill: Skill; node?: string; wide?: boolean }) {
  return (
    <span className={`${styles.chip} ${wide ? styles.wideChip : ""}`} data-node={node}>
      <span className={styles.icon}>
        <SkillIcon skill={skill} className="size-4" />
      </span>
      <span className={styles.name}>{skill.name}</span>
    </span>
  );
}

function Layer({ node, title, skills }: { node: string; title: string; skills: Skill[] }) {
  if (skills.length === 0) return null;
  return (
    <div className={`${styles.layer} ${styles[node] ?? ""}`} data-node={node}>
      <h3 className={styles.layerTitle}>{title}</h3>
      <ul className={styles.chips}>
        {skills.map((skill) => (
          <li key={skill.id}>
            <Chip skill={skill} />
          </li>
        ))}
      </ul>
    </div>
  );
}

export default async function TechStack() {
  const stack = arrangeStack(await getSkillGroups());
  const { request, response, dataLayer, workspace, pipeline } = stack;
  if (Object.values(stack).every((value) => !value || (Array.isArray(value) && value.length === 0))) return null;

  return (
    <section aria-labelledby="tech-stack-heading" className="pt-12 sm:pt-16">
      <Container>
        <h2 id="tech-stack-heading" className={styles.heading}>
          Technologies I work with
        </h2>
       
        <TechStackMotion>
          <p className="sr-only">{describeStack(stack)}</p>
          <div className={styles.diagram}>
            <Layer node="frontend" title="Frontend (client)" skills={stack.frontend} />

            <div className={styles.link}>
              {request && <Chip skill={request} node="request" wide />}
              {response && <Chip skill={response} node="response" wide />}
            </div>

            <Layer node="backend" title="Backend (server)" skills={stack.backend} />

            <div className={styles.link}>
              {dataLayer && <Chip skill={dataLayer} node="dataLayer" wide />}
            </div>

            <Layer node="database" title="Database" skills={stack.database} />

            {(workspace.length > 0 || pipeline.length > 0) && (
              <div className={styles.workflow}>
                <h3 className={styles.layerTitle}>Dev workflow, AI &amp; deployment</h3>
                <div className={styles.workflowRow}>
                  {workspace.length > 0 && (
                    <ul className={styles.workspace} data-node="workspace">
                      {workspace.map((skill) => (
                        <li key={skill.id}>
                          <Chip skill={skill} />
                        </li>
                      ))}
                    </ul>
                  )}
                  {pipeline.length > 0 && (
                    <ol className={styles.pipeline}>
                      {pipeline.map((skill, index) => (
                        <li key={skill.id}>
                          <Chip skill={skill} node={`pipe-${index}`} />
                        </li>
                      ))}
                    </ol>
                  )}
                </div>
              </div>
            )}
          </div>
        </TechStackMotion>
      </Container>
    </section>
  );
}
