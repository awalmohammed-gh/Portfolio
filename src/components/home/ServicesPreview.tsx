import Link from "next/link";
import { LuArrowUpRight } from "react-icons/lu";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import SectionHeading from "@/components/ui/SectionHeading";
import { getContent, getServices } from "@/lib/data/public";

export default async function ServicesPreview() {
  const [services, home] = await Promise.all([getServices(), getContent("home")]);
  const copy = home.servicesPreview;
  if (services.length === 0) return null;

  return (
    <section aria-labelledby="services-preview" className="pt-8 pb-3 sm:pt-12">
      <Container>
        <SectionHeading compact id="services-preview" title={copy.title} description={copy.description} />

        <ul className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {services.map(({ id, title, description, icon }) => (
            <li key={id} className="reveal">
              <Link
                href="/services"
                className="group flex h-full flex-col rounded-2xl border border-line bg-surface/85 p-4 shadow-card transition hover:-translate-y-1 hover:border-line-strong"
              >
                <span className="flex items-center justify-between">
                  <span className="grid size-9 place-items-center rounded-xl bg-accent-soft text-accent transition group-hover:bg-accent group-hover:text-accent-fg">
                    <Icon name={icon} aria-hidden="true" className="size-5" />
                  </span>
                  <LuArrowUpRight
                    aria-hidden="true"
                    className="size-4 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg"
                  />
                </span>
                <span className="mt-2 text-base font-semibold tracking-tight text-fg">{title}</span>
                <span className="mt-1 text-sm leading-snug text-muted">{description}</span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
