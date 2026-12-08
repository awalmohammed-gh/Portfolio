import { LuExternalLink } from "react-icons/lu";
import Icon from "@/components/ui/Icon";
import type { EducationEntry } from "@/types/education";
import styles from "./about.module.css";

/** Education as a journey: each qualification is a stop joined to the next. */
export default function Education({ education }: { education: EducationEntry[] }) {
  return (
    <ol className={styles.journey}>
      {education.map(({ id, level, icon, institution, institutionShort, qualification, course, note, certificate }) => (
        <li key={id} className={`${styles.stop} reveal`}>
          <span className={styles.node}>
            <Icon name={icon} aria-hidden="true" className="size-5" />
          </span>
          <article className={styles.eduCard}>
            <div className="flex flex-wrap items-center justify-between gap-3">
              {level && <p className="text-xs font-semibold tracking-[0.14em] text-subtle uppercase">{level}</p>}
              {qualification.statusLabel && (
                <span className={styles.status} data-status={qualification.status}>
                  {qualification.statusLabel}
                </span>
              )}
            </div>
            {qualification.shortTitle && (
              <p aria-hidden="true" className={`${styles.degree} text-gradient mt-5`}>
                {qualification.shortTitle}
              </p>
            )}
            <h3 className="mt-4 text-lg leading-snug font-semibold tracking-[-0.02em] text-fg sm:text-xl">
              {qualification.title}
            </h3>
            <p className="mt-1 text-sm text-muted sm:text-base">
              {institution}
              {institutionShort && <span className="text-subtle"> ({institutionShort})</span>}
            </p>
            {course && course !== qualification.title && <p className="mt-1 text-sm text-muted">{course}</p>}
            {note && <p className="mt-4 border-t border-line pt-4 text-sm leading-relaxed text-muted">{note}</p>}
            {certificate && (
              <a
                href={certificate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
              >
                View certificate
                <LuExternalLink aria-hidden="true" className="size-3.5" />
                <span className="sr-only"> for {institution} (opens in a new tab)</span>
              </a>
            )}
          </article>
        </li>
      ))}
    </ol>
  );
}
