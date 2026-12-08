import { LuExternalLink } from "react-icons/lu";
import Tag from "@/components/ui/Tag";
import type { EducationEntry } from "@/types/education";

/** A single timeline containing the qualification, status, and supporting records. */
export default function Education({ education }: { education: EducationEntry[] }) {
  return (
    <ol className="rounded-2xl border border-line bg-surface p-5 shadow-card sm:px-8 sm:py-6">
      {education.map(({ id, institution, institutionShort, qualification, course, note, certificate }) => {
        const completed = qualification.status === "completed";

        return (
          <li
            key={id}
            className="relative pl-7 pb-6 last:pb-0 before:absolute before:top-2 before:bottom-0 before:left-1.5 before:w-px before:bg-accent/25 last:before:hidden sm:pl-10"
          >
            <span aria-hidden="true" className="absolute top-1.5 left-0 size-3 rounded-full bg-accent ring-4 ring-surface" />
            <h3 className="text-lg leading-snug font-bold tracking-tight text-fg sm:text-xl">
              {institution}
              {institutionShort && <span className="font-normal text-muted"> ({institutionShort})</span>}
            </h3>
            <p className="mt-1 text-sm text-muted sm:text-base">{qualification.title}</p>
            {course && course !== qualification.title && <p className="mt-1 text-sm text-muted">{course}</p>}
            {qualification.statusLabel && (
              <Tag tone={completed ? "default" : "warning"} className="mt-2.5">
                {qualification.statusLabel}
              </Tag>
            )}
            {note && <p className="mt-2 max-w-prose text-sm leading-relaxed text-muted">{note}</p>}
            {certificate && (
              <a
                href={certificate.url}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-accent hover:text-accent-hover"
              >
                View certificate
                <LuExternalLink aria-hidden="true" className="size-3.5" />
                <span className="sr-only"> for {institution} (opens in a new tab)</span>
              </a>
            )}
          </li>
        );
      })}
    </ol>
  );
}
