import Link from "next/link";
import type { ReactNode } from "react";
import { LuArrowUpRight, LuMail } from "react-icons/lu";
import { getContent, getSiteSettings } from "@/lib/data/public";
import Container from "./Container";

/**
 * Layered glows over an indigo-to-violet base. Each colour fades out on its
 * own instead of blending straight into the next, which keeps the edges from
 * turning muddy.
 */
const background = [
  "radial-gradient(85% 140% at 100% 0%, rgb(236 72 153 / 0.5) 0%, transparent 58%)",
  "radial-gradient(65% 120% at 92% 112%, rgb(56 189 248 / 0.42) 0%, transparent 62%)",
  "radial-gradient(75% 140% at 0% 100%, rgb(49 46 129 / 0.85) 0%, transparent 62%)",
  "linear-gradient(120deg, #4338ca 0%, #5b34e6 42%, #7c3aed 76%, #9333ea 100%)",
].join(", ");

/** Closing call to action. Pages can override the title/description; defaults come from Page Content. */
export default async function CallToAction({
  title,
  description,
  compact = false,
  singleAction = false,
}: {
  title?: ReactNode;
  description?: string;
  compact?: boolean;
  singleAction?: boolean;
}) {
  const [cta, settings] = await Promise.all([getContent("cta"), singleAction ? null : getSiteSettings()]);
  const body = description ?? cta.description;

  return (
    <section className={compact ? "py-12 sm:py-16" : "py-16 sm:py-24"} aria-labelledby="cta-title">
      <Container>
        <div
          style={{ background }}
          className={`reveal relative overflow-hidden px-6 text-white shadow-[0_30px_70px_-35px_rgb(91_52_230/0.65)] ring-1 ring-white/15 ring-inset sm:px-12 lg:px-16 ${compact
            ? "rounded-3xl py-10 sm:py-14"
            : "rounded-4xl py-14 sm:py-16"}`}
        >
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.14)_1px,transparent_1px)] [background-size:22px_22px] [mask-image:linear-gradient(to_left,black,transparent_70%)]"
            aria-hidden="true"
          />
          <div className={`relative grid ${compact
            ? "gap-6 md:grid-cols-[1.4fr_1fr] md:items-center"
            : "gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-end"}`}>
            <div>
              <h2
                id="cta-title"
                className={`max-w-2xl font-semibold tracking-tight text-balance ${compact ? "text-3xl leading-none sm:text-4xl" : "text-3xl sm:text-4xl lg:text-5xl lg:leading-[1.08]"}`}
              >
                {title || cta.title}
              </h2>
              {body && (
                <p className={`max-w-xl text-white/90 ${compact ? "mt-3 text-sm leading-snug sm:text-base" : "mt-5 text-base leading-7 sm:text-lg sm:leading-8"}`}>
                  {body}
                </p>
              )}
            </div>
            <div className={`flex flex-col ${compact ? "gap-2.5" : "gap-3 sm:flex-row lg:flex-col lg:items-stretch"} ${singleAction ? "md:items-end" : ""}`}>
              <Link
                href="/contact"
                className="group inline-flex h-12 items-center justify-center gap-2 rounded-full bg-white px-6 text-[0.95rem] font-medium text-[#3730a3] transition hover:bg-white/90"
              >
                {cta.primaryLabel}
                <LuArrowUpRight
                  aria-hidden="true"
                  className="size-4 transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                />
              </Link>
              {settings?.email && (
                <a
                  href={`mailto:${settings.email}`}
                  className="inline-flex h-12 items-center justify-center gap-2 rounded-full border border-white/40 px-6 text-[0.95rem] font-medium text-white transition hover:bg-white/10"
                >
                  <LuMail aria-hidden="true" className="size-4" />
                  {cta.secondaryLabel}
                </a>
              )}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
