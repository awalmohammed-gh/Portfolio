import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { getContent, getSkillGroups } from "@/lib/data/public";

export default async function Skills() {
  const [copy, skillGroups] = await Promise.all([getContent("skills"), getSkillGroups()]);
  const groups = skillGroups.filter((group) => group.skills.length > 0);
  if (groups.length === 0) return null;

  return (
    <section aria-labelledby="skills" className="pt-9 sm:pt-12">
      <Container>
        <SectionHeading id="skills" compact title={copy.title || "Technologies I work with"} />

        <div className="mt-5 grid gap-3 md:grid-cols-2">
          {groups.map(({ id, title, icon, skills }) => (
            <article
              key={id}
              className="rounded-2xl border border-line bg-surface p-4 shadow-card sm:p-5"
            >
              <div className="flex items-center gap-3">
                <Icon name={icon} aria-hidden="true" className="size-6 shrink-0 text-accent" />
                <h3 className="text-lg leading-tight font-bold tracking-tight text-fg sm:text-xl">{title}</h3>
              </div>
              <ul className="mt-4 flex flex-wrap gap-2">
                {skills.map((skill) => (
                  <li
                    key={skill.id}
                    className="rounded-lg bg-accent-soft px-2.5 py-1 text-sm leading-snug text-fg [overflow-wrap:anywhere]"
                  >
                    {skill.name}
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
