import Link from "next/link";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import Icon from "@/components/ui/Icon";
import type { Service } from "@/types/content";
import styles from "./services.module.css";

export function serviceAnchor(title: string) {
  return `service-${title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")}`;
}

/** A numbered service card; the header index links to it by anchor. */
export default function ServiceCard({ service, number }: { service: Service; number: number }) {
  const { title, description, icon, includes } = service;

  return (
    <article id={serviceAnchor(title)} className={`${styles.card} reveal`}>
      <span aria-hidden="true" className={styles.number}>
        {String(number).padStart(2, "0")}
      </span>
      <span className={styles.icon}>
        <Icon name={icon} aria-hidden="true" className="size-5" />
      </span>

      <h3 className="mt-6 text-xl leading-tight font-bold tracking-[-0.03em] text-balance text-fg wrap-anywhere sm:text-[1.35rem]">
        {title}
      </h3>
      {description && <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{description}</p>}

      {includes.length > 0 && (
        <ul className={styles.includes} aria-label={`${title} includes`}>
          {includes.map((item) => (
            <li key={item}>
              <span className={styles.check} aria-hidden="true">
                <LuCheck className="size-3" />
              </span>
              {item}
            </li>
          ))}
        </ul>
      )}

      <Link href="/contact" className={styles.cta}>
        Discuss this service
        <span className={styles.ctaArrow} aria-hidden="true">
          <LuArrowRight className="size-4" />
        </span>
        <span className="sr-only">: {title}</span>
      </Link>
    </article>
  );
}
