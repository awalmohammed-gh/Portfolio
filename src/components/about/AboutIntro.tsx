import Image from "next/image";
import { LuArrowRight, LuChevronDown, LuDownload } from "react-icons/lu";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { getContent, getPublishedProjects, getSiteSettings } from "@/lib/data/public";
import { fill } from "@/lib/format";

export default async function AboutIntro() {
  const [about, projects, settings] = await Promise.all([
    getContent("about"),
    getPublishedProjects(),
    getSiteSettings(),
  ]);
  const header = about.header;
  const values = { count: projects.length };
  const hasBiography = about.paragraphs.some(Boolean) || about.facts.length > 0;

  return (
    <section aria-labelledby="about-intro">
      <Container>
        <div className="grid items-center gap-4 border-b border-line pt-10 pb-8 sm:pt-14 sm:pb-12 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] md:gap-7 lg:pt-17">
          <div className="min-w-0">
            {header.eyebrow && (
              <p className="inline-flex rounded-lg bg-accent-soft px-3 py-1.5 text-xs font-bold tracking-[0.12em] text-accent uppercase">
                {header.eyebrow}
              </p>
            )}
            <h1 id="about-intro" className="mt-4 text-[clamp(2.65rem,5.2vw,5.2rem)] leading-[1.06] font-bold tracking-[-0.065em] text-balance text-fg [overflow-wrap:anywhere]">
              {header.title.lead || settings.siteName}
              {header.title.highlight && <> <span className="text-accent">{header.title.highlight}</span></>}
            </h1>
            {(about.title.lead || about.title.highlight) && (
              <p className="mt-2 text-xl leading-tight font-bold tracking-tight text-balance text-fg sm:text-2xl lg:text-3xl">
                {about.title.lead}{" "}<span className="text-accent">{about.title.highlight}</span>
              </p>
            )}
            {header.description && (
              <p className="mt-5 max-w-[54ch] text-base leading-relaxed text-pretty text-muted sm:text-lg">
                {header.description}
              </p>
            )}
            <div className="mt-6 flex flex-wrap gap-3 [&>a]:rounded-xl">
              {about.primaryCta.href && about.primaryCta.label && (
                <ButtonLink href={about.primaryCta.href}>
                  {about.primaryCta.label}
                  <LuArrowRight aria-hidden="true" className="size-4" />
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
          </div>
          <Image
            src="/images/about-layered-illustration.webp"
            alt=""
            width={960}
            height={960}
            sizes="(min-width: 1024px) 420px, (min-width: 768px) 37vw, 288px"
            className="mx-auto h-auto w-full max-w-72 md:max-w-[26rem]"
          />
          {hasBiography && (
            <details className="group text-sm text-muted md:col-span-2">
              <summary className="inline-flex cursor-pointer list-none items-center gap-2 rounded-lg font-medium text-accent [&::-webkit-details-marker]:hidden">
                {about.eyebrow || "More about my background"}
                <LuChevronDown aria-hidden="true" className="size-4 group-open:rotate-180" />
              </summary>
              <div className="mt-4 max-w-3xl space-y-3 text-base leading-relaxed">
                {about.paragraphs.filter(Boolean).map((paragraph, index) => <p key={index}>{fill(paragraph, values)}</p>)}
              </div>
              {about.facts.length > 0 && (
                <dl className="mt-5 grid gap-3 sm:grid-cols-3">
                  {about.facts.map(({ icon, label, value }) => (
                    <div key={label} className="rounded-xl border border-line bg-surface p-4">
                      <dt className="flex items-center gap-2">
                        <Icon name={icon} aria-hidden="true" className="size-4 text-accent" />
                        {label}
                      </dt>
                      <dd className="mt-1.5 font-medium text-fg">{fill(value, values)}</dd>
                    </div>
                  ))}
                </dl>
              )}
            </details>
          )}
        </div>
      </Container>
    </section>
  );
}
