import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { getContent, getPublishedProjects } from "@/lib/data/public";
import { fill } from "@/lib/format";
import SectionLabel, { sectionTitle } from "./SectionLabel";
import styles from "./about.module.css";

/** The biography: a lead paragraph, the rest of the story, and quick facts beside it. */
export default async function AboutStory({ index }: { index: string }) {
  const [about, projects] = await Promise.all([getContent("about"), getPublishedProjects()]);
  const values = { count: projects.length };
  const [lead, ...rest] = about.paragraphs.filter(Boolean);
  if (!lead && about.facts.length === 0) return null;

  return (
    <section aria-labelledby="story-heading" className="border-t border-line py-16 sm:py-24">
      <Container>
        <div className="grid gap-12 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <SectionLabel index={index}>Story</SectionLabel>
            <h2 id="story-heading" className={sectionTitle}>
              {about.eyebrow || "More about my background"}
            </h2>
            {about.facts.length > 0 && (
              <dl className="mt-10 grid gap-3 sm:grid-cols-3 lg:grid-cols-1">
                {about.facts.map(({ icon, label, value }) => (
                  <div
                    key={label}
                    className="reveal flex items-center gap-4 rounded-2xl border border-line bg-surface p-4 shadow-card"
                  >
                    <span className={styles.factIcon}>
                      <Icon name={icon} aria-hidden="true" className="size-5" />
                    </span>
                    <div className="flex min-w-0 flex-col-reverse">
                      <dd className="mt-0.5 font-semibold text-fg">{fill(value, values)}</dd>
                      <dt className="text-xs tracking-[0.08em] text-subtle uppercase">{label}</dt>
                    </div>
                  </div>
                ))}
              </dl>
            )}
          </div>

          {lead && (
            <div className={`${styles.story} reveal`}>
              <p className="text-xl leading-snug font-medium tracking-[-0.02em] text-balance text-fg sm:text-2xl lg:text-[1.75rem] lg:leading-[1.35]">
                {fill(lead, values)}
              </p>
              <div className="mt-8 space-y-5 text-base leading-8 text-pretty text-muted sm:text-[1.05rem]">
                {rest.map((paragraph, i) => (
                  <p key={i}>{fill(paragraph, values)}</p>
                ))}
              </div>
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}
