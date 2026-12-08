import Link from "next/link";
import { LuArrowRight, LuCheck } from "react-icons/lu";
import Icon from "@/components/ui/Icon";
import type { Service } from "@/types/content";

export default function ServiceCard({ service }: { service: Service }) {
  const { title, description, icon, includes } = service;

  return (
    <article className="group flex h-full min-w-0 flex-col rounded-2xl border border-line bg-surface p-5 shadow-card transition hover:border-line-strong sm:p-6">
      <div className="flex items-center gap-3">
        <span className="grid size-11 shrink-0 place-items-center rounded-xl bg-accent-soft text-accent">
          <Icon name={icon} aria-hidden="true" className="size-5" />
        </span>
        <h3 className="min-w-0 text-lg leading-tight font-bold tracking-tight text-fg [overflow-wrap:anywhere] sm:text-xl">{title}</h3>
      </div>

      {description && <p className="mt-3 text-sm leading-relaxed text-muted sm:text-[0.95rem]">{description}</p>}

      {includes.length > 0 && (
        <ul className="mt-3 space-y-1.5">
          {includes.map((item) => (
            <li key={item} className="flex items-start gap-2 text-sm leading-snug text-fg">
              <LuCheck aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-accent" />
              {item}
            </li>
          ))}
        </ul>
      )}

      <div className="mt-auto pt-3">
        <Link
          href="/contact"
          aria-label={`Discuss this service: ${title}`}
          className="inline-flex min-h-9 items-center gap-1.5 rounded-sm text-sm font-semibold text-accent hover:text-accent-hover"
        >
          Discuss this service
          <LuArrowRight aria-hidden="true" className="size-4 transition group-hover:translate-x-0.5" />
        </Link>
      </div>
    </article>
  );
}
