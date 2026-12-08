import Link from "next/link";
import { LuArrowRight, LuArrowUpRight } from "react-icons/lu";
import ButtonLink from "@/components/ui/ButtonLink";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { getContent, getServices } from "@/lib/data/public";
import HomeSectionHeader from "./HomeSectionHeader";
import styles from "./home.module.css";

export default async function ServicesPreview() {
  const [services, home] = await Promise.all([getServices(), getContent("home")]);
  const copy = home.servicesPreview;
  if (services.length === 0) return null;

  return (
    <section aria-labelledby="services-preview" className="border-t border-line py-16 sm:py-24">
      <Container>
        <HomeSectionHeader
          id="services-preview"
          index="03"
          label={copy.eyebrow || "Services"}
          title={copy.title || "How I can help"}
          description={copy.description}
          action={
            <ButtonLink href="/services" variant="secondary">
              {copy.buttonLabel || "Explore services"}
              <LuArrowRight aria-hidden="true" className="size-4 transition group-hover/button:translate-x-0.5" />
            </ButtonLink>
          }
        />

        <ul className={`${styles.services} mt-12`}>
          {services.map(({ id, title, description, icon }, index) => (
            <li key={id} className={`${styles.service} reveal`}>
              <Link href="/services" className={styles.serviceLink}>
                <span aria-hidden="true" className={styles.serviceNumber}>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className={styles.serviceIcon}>
                  <Icon name={icon} aria-hidden="true" className="size-5" />
                </span>
                <span className="min-w-0">
                  <span className="block text-base leading-tight font-bold tracking-[-0.02em] text-fg sm:text-lg">{title}</span>
                  {description && (
                    <span className={`${styles.serviceDescription} mt-1 text-sm leading-snug text-muted`}>{description}</span>
                  )}
                </span>
                <span aria-hidden="true" className={styles.serviceArrow}>
                  <LuArrowUpRight className="size-4" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
