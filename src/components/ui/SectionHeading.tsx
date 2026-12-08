import type { ReactNode } from "react";
import Eyebrow from "./Eyebrow";

export default function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
  compact = false,
  id,
}: {
  eyebrow?: string;
  title: ReactNode;
  description?: ReactNode;
  align?: "left" | "center";
  compact?: boolean;
  id?: string;
}) {
  const centered = align === "center";
  return (
    <div className={`reveal max-w-2xl ${centered ? "mx-auto text-center" : ""}`}>
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <h2
        id={id}
        className={compact
          ? "text-3xl leading-tight font-bold tracking-[-0.045em] text-fg sm:text-4xl"
          : "mt-4 text-3xl font-semibold tracking-tight text-balance text-fg sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]"}
      >
        {title}
      </h2>
      {description && (
        <p className={compact
          ? "mt-2 max-w-[65ch] text-sm leading-relaxed text-pretty text-muted sm:text-base"
          : "mt-4 text-base leading-7 text-pretty text-muted sm:text-lg sm:leading-8"}>
          {description}
        </p>
      )}
    </div>
  );
}
