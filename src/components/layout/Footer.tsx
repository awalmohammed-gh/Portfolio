import Link from "next/link";
import { LuArrowUp, LuMail, LuPhone } from "react-icons/lu";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import Logo from "@/components/ui/Logo";
import { getContent, getServices, getSiteSettings } from "@/lib/data/public";
import { telHref } from "@/lib/format";
import { navLinks } from "@/lib/navigation";

export default async function Footer() {
  const [settings, footer, services] = await Promise.all([
    getSiteSettings(), getContent("footer"), getServices(),
  ]);

  return (
    <footer className="mt-auto bg-surface/35">
      <Container>
        <div className="grid gap-x-8 gap-y-6 pb-5 sm:grid-cols-2 lg:grid-cols-[1.5fr_0.55fr_1.25fr_1fr]">
          <div>
            <Link href="/" className="inline-flex items-center rounded-lg" aria-label={`${settings.siteName}, home`}>
              <Logo name={settings.siteName} image={settings.logo ?? undefined} />
            </Link>
            <p className="mt-1 text-[0.6rem] font-medium tracking-[0.18em] text-subtle uppercase">{settings.jobTitle}</p>
            {footer.tagline && (
              <p className="mt-2 max-w-[33ch] text-sm leading-snug text-muted">{footer.tagline}</p>
            )}
          </div>

          <nav aria-label="Footer">
            <p className="text-sm font-semibold text-fg">Pages</p>
            <ul className="mt-2 space-y-1 text-sm">
              {navLinks.map(({ href, label }) => (
                <li key={href}>
                  <Link href={href} className="text-muted transition hover:text-accent">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {services.length > 0 && (
            <nav aria-label="Footer services">
              <p className="text-sm font-semibold text-fg">Services</p>
              <ul className="mt-2 space-y-1 text-sm">
                {services.map(({ id, title }) => (
                  <li key={id}>
                    <Link href="/services" className="text-muted transition hover:text-accent">{title}</Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}

          <div>
            <p className="text-sm font-semibold text-fg">Get in touch</p>
            <ul className="mt-2 space-y-2 text-sm">
              {settings.email && (
                <li>
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex items-center gap-2.5 break-all text-muted transition hover:text-accent"
                  >
                    <LuMail aria-hidden="true" className="size-4 shrink-0 text-accent" />
                    {settings.email}
                  </a>
                </li>
              )}
              {settings.phones.map((phone) => (
                <li key={phone.number}>
                  <a
                    href={telHref(phone.number)}
                    className="inline-flex items-center gap-2.5 text-muted transition hover:text-accent"
                  >
                    <LuPhone aria-hidden="true" className="size-4 shrink-0 text-accent" />
                    {phone.display}
                  </a>
                </li>
              ))}
            </ul>
            {settings.socialLinks.length > 0 && (
              <ul className="mt-5 flex gap-2">
                {settings.socialLinks.map(({ label, url, icon }) => (
                  <li key={url}>
                    <a
                      href={url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${label} (opens in a new tab)`}
                      className="grid size-10 place-items-center rounded-full border border-line text-muted transition hover:border-line-strong hover:text-fg"
                    >
                      <Icon name={icon} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line py-3 text-xs text-subtle">
          <p>
            © <CurrentYear /> {settings.siteName}. All rights reserved.
          </p>
          <a
            href="#main"
            className="inline-flex items-center gap-2 rounded-full transition hover:text-fg"
          >
            Back to top
            <LuArrowUp aria-hidden="true" className="size-4" />
          </a>
        </div>
      </Container>
    </footer>
  );
}

async function CurrentYear() {
  "use cache";
  return <>{new Date().getFullYear()}</>;
}
