import { LuArrowRight } from "react-icons/lu";
import ServiceCard from "@/components/services/ServiceCard";
import ButtonLink from "@/components/ui/ButtonLink";
import CallToAction from "@/components/ui/CallToAction";
import Container from "@/components/ui/Container";
import SectionHeading from "@/components/ui/SectionHeading";
import { getContent, getServices } from "@/lib/data/public";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const copy = await getContent("services");
  return pageMetadata("/services", copy.seo);
}

export default async function ServicesPage() {
  const [services, copy] = await Promise.all([getServices(), getContent("services")]);
  const { header, process } = copy;
  const heading = header.title.lead || (header.title.highlight ? "" : "Services");
  const processHeading = process.title || "How we’ll work";

  return (
    <>
      <Container className="pt-9 sm:pt-12">
        <header className="mb-8 sm:mb-10">
          {header.eyebrow && header.eyebrow.toLowerCase() !== heading.toLowerCase() && (
            <p className="mb-2 text-xs font-bold tracking-widest text-accent uppercase">{header.eyebrow}</p>
          )}
          <h1 id="services-heading" className="text-4xl leading-tight font-extrabold tracking-[-0.06em] text-balance text-fg sm:text-[3.5rem]">
            {heading}{heading && header.title.highlight ? " " : ""}
            {header.title.highlight && <span className="text-accent">{header.title.highlight}</span>}
          </h1>
          {header.description && (
            <p className="mt-1.5 max-w-2xl text-base leading-relaxed text-pretty text-muted sm:text-lg">{header.description}</p>
          )}
          <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
            <ButtonLink href="/contact" className="rounded-xl">Discuss your project</ButtonLink>
            <ButtonLink href="/projects" variant="ghost">
              View projects <LuArrowRight aria-hidden="true" className="size-4" />
            </ButtonLink>
          </div>
        </header>

        {services.length > 0 && (
          <section aria-labelledby="services-list">
            <h2 id="services-list" className="sr-only">Available services</h2>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service) => <ServiceCard key={service.id} service={service} />)}
            </div>
          </section>
        )}
      </Container>

      {process.steps.length > 0 && (
        <section aria-labelledby="process" className="pt-10 pb-2 sm:pt-13">
          <Container>
            <SectionHeading
              id="process"
              compact
              eyebrow={process.eyebrow.toLowerCase() === processHeading.toLowerCase() ? undefined : process.eyebrow}
              title={processHeading}
              description={process.description}
            />
            <ol className="mt-6 grid gap-5 md:grid-cols-3">
              {process.steps.map(({ title, text }, index) => (
                <li key={`${title}-${index}`} className="group min-w-0">
                  <div aria-hidden="true" className="mb-2.5 flex items-center gap-3">
                    <span className="grid size-10 shrink-0 place-items-center rounded-full bg-accent-soft text-lg font-bold text-accent">{index + 1}</span>
                    {(index + 1) % 3 !== 0 && (
                      <span className="hidden h-px flex-1 bg-linear-to-r from-line to-accent/50 group-last:invisible md:block" />
                    )}
                  </div>
                  <h3 className="text-lg leading-tight font-bold tracking-tight text-fg sm:text-xl">{title}</h3>
                  <p className="mt-1.5 max-w-prose text-sm leading-relaxed text-muted sm:text-base">{text}</p>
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
