import { LuArrowDown, LuArrowRight } from "react-icons/lu";
import SectionLabel, { sectionTitle } from "@/components/about/SectionLabel";
import ServiceCard, { serviceAnchor } from "@/components/services/ServiceCard";
import styles from "@/components/services/services.module.css";
import ButtonLink from "@/components/ui/ButtonLink";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { getContent, getServices } from "@/lib/data/public";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const copy = await getContent("services");
  return pageMetadata("/services", copy.seo);
}

const pad = (n: number) => String(n).padStart(2, "0");

export default async function ServicesPage() {
  const [services, copy] = await Promise.all([getServices(), getContent("services")]);
  const { header, process } = copy;
  const heading = header.title.lead || (header.title.highlight ? "" : "Services");
  const showEyebrow = header.eyebrow && header.eyebrow.toLowerCase() !== heading.toLowerCase();
  const processHeading = process.title || "How we’ll work";

  return (
    <>
      <section className="relative isolate overflow-hidden">
        <div aria-hidden="true" className={styles.backdrop} />
        <Container className="grid items-center gap-12 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-16 lg:pt-20 lg:pb-24">
          <header className="min-w-0">
            <p className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.pulse} />
              {showEyebrow ? header.eyebrow : "What I do"}
            </p>
            <h1
              id="services-heading"
              className="mt-6 text-[clamp(3rem,8vw,6.5rem)] leading-[0.95] font-bold tracking-[-0.055em] text-balance text-fg wrap-anywhere"
            >
              {heading}
              {heading && header.title.highlight ? " " : ""}
              {header.title.highlight && <span className="text-gradient">{header.title.highlight}</span>}
              {services.length > 0 && (
                <span className={styles.countMark} aria-label={`${services.length} services`}>
                  {pad(services.length)}
                </span>
              )}
            </h1>
            {header.description && (
              <p className="mt-6 max-w-[50ch] text-base leading-relaxed text-pretty text-muted sm:text-lg">{header.description}</p>
            )}
            <div className="mt-8 flex flex-wrap gap-3">
              <ButtonLink href="/contact">
                Discuss your project
                <LuArrowRight aria-hidden="true" className="size-4 transition group-hover/button:translate-x-0.5" />
              </ButtonLink>
              <ButtonLink href="/projects" variant="secondary">
                View projects
              </ButtonLink>
            </div>
          </header>

          {services.length > 0 && (
            <nav aria-label="Services on this page" className={styles.index}>
              <p className={styles.indexHead} aria-hidden="true">
                <span>Index</span>
                <span>{pad(services.length)} services</span>
              </p>
              <ul>
                {services.map(({ id, title, icon }, index) => (
                  <li key={id}>
                    <a href={`#${serviceAnchor(title)}`} className={styles.indexLink}>
                      <span className={styles.indexNumber} aria-hidden="true">{pad(index + 1)}</span>
                      <span className={styles.indexIcon} aria-hidden="true">
                        <Icon name={icon} className="size-4" />
                      </span>
                      <span className="min-w-0 truncate">{title}</span>
                      <LuArrowDown aria-hidden="true" className={`${styles.indexArrow} size-4`} />
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          )}
        </Container>
      </section>

      {services.length > 0 && (
        <section aria-labelledby="services-list" className="border-t border-line py-16 sm:py-24">
          <Container>
            <SectionLabel index="01">Services</SectionLabel>
            <h2 id="services-list" className={sectionTitle}>
              What I can build for you
            </h2>
            <div className={`${styles.grid} reveal-stagger mt-12`}>
              {services.map((service, index) => (
                <ServiceCard key={service.id} service={service} number={index + 1} />
              ))}
            </div>
          </Container>
        </section>
      )}

      {process.steps.length > 0 && (
        <section aria-labelledby="process" className="border-t border-line py-16 sm:py-24">
          <Container>
            <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)] lg:items-end">
              <div>
                <SectionLabel index={services.length > 0 ? "02" : "01"}>Process</SectionLabel>
                <h2 id="process" className={sectionTitle}>
                  {processHeading}
                </h2>
              </div>
              {process.description && (
                <p className="max-w-[52ch] text-base leading-relaxed text-pretty text-muted sm:text-lg lg:justify-self-end">
                  {process.description}
                </p>
              )}
            </div>
            <ol className={`${styles.steps} mt-12`}>
              {process.steps.map(({ title, text }, index) => (
                <li key={`${title}-${index}`} className={`${styles.step} reveal`}>
                  <span className={styles.stepNode} aria-hidden="true">
                    {pad(index + 1)}
                  </span>
                  <div className={styles.stepCard}>
                    <p className="font-mono text-xs tracking-[0.14em] text-subtle uppercase">
                      Step {index + 1}
                      <span className="sr-only"> of {process.steps.length}</span>
                    </p>
                    <h3 className="mt-2 text-lg leading-tight font-bold tracking-[-0.02em] text-fg sm:text-xl">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted sm:text-base">{text}</p>
                  </div>
                </li>
              ))}
            </ol>
          </Container>
        </section>
      )}

      <CallToAction compact singleAction title={copy.cta.title || undefined} description={copy.cta.description} />
    </>
  );
}
