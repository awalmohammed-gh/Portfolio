import { LuMail, LuPhone } from "react-icons/lu";
import ContactForm from "@/components/contact/ContactForm";
import CopyButton from "@/components/contact/CopyButton";
import styles from "@/components/contact/contact.module.css";
import Container from "@/components/ui/Container";
import Icon from "@/components/ui/Icon";
import { getContent, getServices, getSiteSettings } from "@/lib/data/public";
import { telHref } from "@/lib/format";
import { pageMetadata } from "@/lib/metadata";

export async function generateMetadata() {
  const copy = await getContent("contact");
  return pageMetadata("/contact", copy.seo);
}

export default async function ContactPage() {
  const [copy, settings, services] = await Promise.all([
    getContent("contact"),
    getSiteSettings(),
    getServices(),
  ]);
  const showForm = settings.contactFormEnabled && Boolean(settings.email);
  const { header, note } = copy;
  const hasPanel = Boolean(settings.email) || settings.phones.length > 0 || Boolean(note.title || note.text);

  return (
    <section aria-labelledby="contact-heading" className="relative isolate overflow-hidden pb-16 sm:pb-24">
      <div aria-hidden="true" className={styles.backdrop} />
      <Container>
        <header className="max-w-4xl pt-12 pb-12 sm:pt-16 sm:pb-14 lg:pt-20">
          {header.eyebrow && (
            <p className={styles.eyebrow}>
              <span aria-hidden="true" className={styles.pulse} />
              {header.eyebrow}
            </p>
          )}
          <h1
            id="contact-heading"
            className="mt-6 text-[clamp(2.75rem,7vw,6rem)] leading-[0.98] font-bold tracking-[-0.05em] text-balance text-fg"
          >
            {header.title.lead}
            {header.title.lead && header.title.highlight ? " " : ""}
            {header.title.highlight && <span className="text-gradient">{header.title.highlight}</span>}
          </h1>
          {header.description && (
            <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-pretty text-muted sm:text-lg">{header.description}</p>
          )}
        </header>

        <div className={`grid items-start gap-6 lg:gap-8 ${showForm ? "lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)]" : "max-w-2xl"}`}>
          <div className="space-y-5 lg:sticky lg:top-28">
            {hasPanel && (
              <div className={`${styles.frame} reveal`}>
                <div className={styles.panel}>
                  {settings.email && (
                    <div className={styles.channel}>
                      <span className={styles.channelIcon}>
                        <LuMail aria-hidden="true" className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className={styles.channelLabel}>Email</span>
                        <a href={`mailto:${settings.email}`} className={styles.channelValue}>
                          {settings.email}
                        </a>
                      </span>
                      <CopyButton value={settings.email} label="Copy email address" />
                    </div>
                  )}

                  {settings.phones.length > 0 && (
                    <div className={styles.channel}>
                      <span className={styles.channelIcon}>
                        <LuPhone aria-hidden="true" className="size-5" />
                      </span>
                      <span className="min-w-0">
                        <span className={styles.channelLabel}>{settings.phones.length > 1 ? "Phone numbers" : "Phone"}</span>
                        <span className="mt-0.5 flex flex-wrap gap-x-4">
                          {settings.phones.map((phone) => (
                            <a key={phone.number} href={telHref(phone.number)} className={styles.channelValue}>
                              {phone.display}
                            </a>
                          ))}
                        </span>
                      </span>
                      <span />
                    </div>
                  )}

                  {(note.title || note.text) && (
                    <div className={styles.note}>
                      <span aria-hidden="true" className={styles.quote}>
                        &ldquo;
                      </span>
                      {note.title && <p className="pr-10 text-base font-bold tracking-[-0.01em] text-fg">{note.title}</p>}
                      {note.text && <p className="mt-2 text-sm leading-relaxed text-muted">{note.text}</p>}
                    </div>
                  )}
                </div>
              </div>
            )}

            {settings.socialLinks.length > 0 && (
              <ul className="flex flex-wrap gap-2" aria-label="Social profiles">
                {settings.socialLinks.map(({ label, url, icon }) => (
                  <li key={url}>
                    <a href={url} target="_blank" rel="noopener noreferrer" className={styles.social}>
                      <Icon name={icon} aria-hidden="true" />
                      {label}
                      <span className="sr-only"> (opens in a new tab)</span>
                    </a>
                  </li>
                ))}
              </ul>
            )}
          </div>

          {showForm && (
            <ContactForm
              email={settings.email}
              serviceTitles={services.map((service) => service.title)}
              copy={copy.form}
            />
          )}
        </div>
      </Container>
    </section>
  );
}
