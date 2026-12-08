import type { ReactNode } from "react";

/** Numbered label above an About page section, e.g. "01 — Story". */
export default function SectionLabel({ index, children }: { index: string; children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs font-medium tracking-[0.18em] text-subtle uppercase">
      <span className="text-accent">{index}</span>
      <span aria-hidden="true" className="h-px w-10 bg-line-strong/40" />
      {children}
    </p>
  );
}

/** Shared heading style for About page sections. */
export const sectionTitle =
  "mt-4 text-3xl leading-[1.05] font-bold tracking-[-0.04em] text-balance text-fg sm:text-4xl lg:text-5xl";
