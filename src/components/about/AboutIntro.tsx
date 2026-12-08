import { LuArrowRight, LuDownload } from "react-icons/lu";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SkillIcon from "@/components/ui/SkillIcon";
import { getContent, getEducation, getPublishedProjects, getSiteSettings, getSkillGroups } from "@/lib/data/public";
import { fill } from "@/lib/format";
import styles from "./about.module.css";

export default async function AboutIntro() {
  const [about, hero, projects, settings, skillGroups, education] = await Promise.all([
    getContent("about"),
    getContent("hero"),
    getPublishedProjects(),
    getSiteSettings(),
    getSkillGroups(),
    getEducation(),
  ]);
  const { header } = about;
  const name = settings.siteName;
  const skills = skillGroups.flatMap((group) => group.skills);
  const coreTools = hero.coreStack
    .map((name) => skills.find((skill) => skill.name === name))
    .filter((skill) => skill !== undefined)
    .slice(0, 4);
  const degree = education[0];
  const focus = about.facts[0];

  // The editor card spells out a profile from real data, skipping anything missing.
  const fields = (
    [
      ["name", name],
      ["role", settings.jobTitle],
      ["stack", coreTools.map((skill) => skill.name)],
      ["projects", projects.length],
      ["education", degree ? [degree.qualification.shortTitle, degree.institutionShort].filter(Boolean).join(" · ") : ""],
    ] as [string, string | number | string[]][]
  ).filter(([, value]) => (Array.isArray(value) ? value.length > 0 : value !== "" && value !== 0));

  const stats = [
    projects.length > 0 && { value: String(projects.length).padStart(2, "0"), label: "Published projects" },
    skills.length > 0 && { value: String(skills.length), label: "Technologies" },
    degree?.qualification.shortTitle && {
      value: degree.qualification.shortTitle,
      label: degree.institutionShort || degree.level,
    },
  ].filter((stat) => stat !== false && stat !== undefined && stat !== "");

  return (
    <section aria-labelledby="about-intro" className="relative isolate overflow-hidden">
      <div aria-hidden="true" className={styles.backdrop} />
      <Container>
        <div className="grid items-center gap-14 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:gap-16 lg:pt-20 lg:pb-24">
          <div className="min-w-0">
            {header.eyebrow && (
              <p className={styles.eyebrow}>
                <span aria-hidden="true" className={styles.pulse} />
                {header.eyebrow}
              </p>
            )}
            <h1
              id="about-intro"
              className="mt-6 text-[clamp(2.75rem,6.2vw,5.5rem)] leading-[0.98] font-bold tracking-[-0.05em] text-balance text-fg [overflow-wrap:anywhere]"
            >
              {header.title.lead || settings.siteName}
              {header.title.highlight && <> <span className="text-gradient">{header.title.highlight}</span></>}
            </h1>
            {(about.title.lead || about.title.highlight) && (
              <p className="mt-4 text-2xl leading-tight font-semibold tracking-[-0.03em] text-balance text-fg sm:text-3xl lg:text-4xl">
                {about.title.lead} <span className="text-gradient">{about.title.highlight}</span>
              </p>
            )}
            {header.description && (
              <p className="mt-6 max-w-[52ch] text-base leading-relaxed text-pretty text-muted sm:text-lg">
                {header.description}
              </p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              {about.primaryCta.href && about.primaryCta.label && (
                <ButtonLink href={about.primaryCta.href}>
                  {about.primaryCta.label}
                  <LuArrowRight aria-hidden="true" className="size-4 transition group-hover/button:translate-x-0.5" />
                </ButtonLink>
              )}
              {about.secondaryCta.href && about.secondaryCta.label && (
                <ButtonLink href={about.secondaryCta.href} variant="secondary">
                  {about.secondaryCta.label}
                </ButtonLink>
              )}
              {about.resumeUrl && (
                <ButtonLink href={about.resumeUrl} variant="secondary" external>
                  <LuDownload aria-hidden="true" className="size-4" />
                  {about.resumeLabel || "Résumé"}
                </ButtonLink>
              )}
            </div>
            {stats.length > 0 && (
              <dl className={`${styles.stats} mt-10 border-t border-line pt-6`}>
                {stats.map(({ value, label }) => (
                  <div key={label} className="flex min-w-0 flex-col-reverse">
                    <dt className="mt-1 text-xs text-muted sm:text-sm">{label}</dt>
                    <dd className="text-2xl font-bold tracking-[-0.03em] text-fg tabular-nums sm:text-3xl">{value}</dd>
                  </div>
                ))}
              </dl>
            )}
          </div>

          <figure className={styles.portrait} aria-label={`Profile of ${name}`}>
            <div className={styles.frame}>
              <div className={styles.editor}>
                <div className={styles.editorBar} aria-hidden="true">
                  <span />
                  <span />
                  <span />
                  <p>developer.ts</p>
                </div>
                <pre className={styles.code}>
                  <code>
                    <span className={styles.kw}>const</span> <span className={styles.var}>developer</span> = {"{"}
                    {"\n"}
                    {fields.map(([key, value]) => (
                      <span key={key} className={styles.line}>
                        {"  "}
                        <span className={styles.key}>{key}</span>:{" "}
                        {Array.isArray(value) ? (
                          <>
                            [{"\n"}
                            {value.map((item) => (
                              <span key={item}>
                                {"    "}
                                <span className={styles.str}>&quot;{item}&quot;</span>,{"\n"}
                              </span>
                            ))}
                            {"  ]"}
                          </>
                        ) : typeof value === "number" ? (
                          <span className={styles.num}>{value}</span>
                        ) : (
                          <span className={styles.str}>&quot;{value}&quot;</span>
                        )}
                        ,{"\n"}
                      </span>
                    ))}
                    {"};"}
                    {"\n\n"}
                    <span className={styles.kw}>export default</span> <span className={styles.var}>developer</span>;
                    <span aria-hidden="true" className={styles.cursor} />
                  </code>
                </pre>
              </div>
            </div>
            {focus && (
              <figcaption className={`${styles.badge} ${styles.focusBadge}`}>
                <span className={styles.badgeIcon}>
                  <Icon name={focus.icon} aria-hidden="true" className="size-4" />
                </span>
                <span>
                  <span className="block text-[0.7rem] text-subtle">{focus.label}</span>
                  <span className="block font-semibold">{fill(focus.value, { count: projects.length })}</span>
                </span>
              </figcaption>
            )}
              {coreTools.length > 0 && (
                <div className={`${styles.badge} ${styles.stackBadge}`}>
                  <span className={styles.stackIcons} aria-hidden="true">
                    {coreTools.map((skill) => (
                      <span key={skill.id}>
                        <SkillIcon skill={skill} className="size-3.5" />
                      </span>
                    ))}
                  </span>
                  <span>
                    <span className="block text-[0.7rem] text-subtle">{hero.coreStackTitle || "Core tools"}</span>
                    <span className="block font-semibold">
                      {coreTools.slice(0, 2).map((skill) => skill.name).join(" · ")}
                      {coreTools.length > 2 && <span className="text-subtle"> +{coreTools.length - 2}</span>}
                    </span>
                  </span>
                </div>
              )}
          </figure>
        </div>
      </Container>
    </section>
  );
}
