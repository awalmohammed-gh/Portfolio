import type { ReactNode } from "react";
import SectionLabel, { sectionTitle } from "@/components/about/SectionLabel";

/** Numbered label, title and description for a home page section, with an optional action on the right. */
export default function HomeSectionHeader({
  id,
  index,
  label,
  title,
  description,
  action,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  description?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="grid gap-6 lg:grid-cols-[minmax(0,1fr)_auto] lg:items-end">
      <div className="max-w-3xl">
        <SectionLabel index={index}>{label}</SectionLabel>
        <h2 id={id} className={sectionTitle}>
          {title}
        </h2>
        {description && <p className="mt-4 max-w-[60ch] text-base leading-relaxed text-pretty text-muted sm:text-lg">{description}</p>}
      </div>
      {action && <div className="lg:pb-1">{action}</div>}
    </div>
  );
}
