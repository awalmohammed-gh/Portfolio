"use client";

import { useState, type FormEvent } from "react";
import { LuCircleCheck, LuMail, LuSend } from "react-icons/lu";
import styles from "./contact.module.css";

/**
 * Frontend-only contact form: it composes an email in the visitor's mail app
 * instead of posting to a server.
 */
type FormCopy = {
  title: string;
  description: string;
  submitLabel: string;
  hint: string;
  successMessage: string;
};

const messageLimit = 5000;

export default function ContactForm({
  email: recipient,
  serviceTitles,
  copy,
}: {
  email: string;
  serviceTitles: string[];
  copy: FormCopy;
}) {
  const [opened, setOpened] = useState(false);
  const [messageLength, setMessageLength] = useState(0);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "").trim();
    const email = String(data.get("email") ?? "").trim();
    const service = String(data.get("service") ?? "").trim();
    const message = String(data.get("message") ?? "").trim();

    const subject = `Project enquiry${service ? `: ${service}` : ""} from ${name}`;
    const body = [
      message,
      "",
      "—",
      `Name: ${name}`,
      `Email: ${email}`,
      ...(service ? [`Service: ${service}`] : []),
    ].join("\n");

    window.location.href = `mailto:${recipient}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setOpened(true);
  }

  const services = [...serviceTitles, "Something else"];

  return (
    <form onSubmit={handleSubmit} aria-labelledby="contact-form-title" className={`${styles.form} reveal`}>
      <div className="flex items-start justify-between gap-4">
        <div>
          <h2 id="contact-form-title" className="text-2xl leading-tight font-bold tracking-[-0.03em] text-fg sm:text-3xl">
            {copy.title}
          </h2>
          {copy.description && <p className="mt-2 text-[0.95rem] leading-relaxed text-muted">{copy.description}</p>}
        </div>
        <span aria-hidden="true" className="hidden size-12 shrink-0 place-items-center rounded-2xl bg-accent-soft text-accent sm:grid">
          <LuMail className="size-5" />
        </span>
      </div>

      <fieldset className={`${styles.fieldset} mt-8`}>
        <legend className={styles.legend}>
          <span className={styles.legendNumber} aria-hidden="true">01</span>
          About you
        </legend>
        <div className="mt-5 grid gap-5 sm:grid-cols-2">
          <label className={styles.label}>
            Your name
            <input name="name" required autoComplete="name" maxLength={120} className={styles.field} placeholder="Your full name" />
          </label>
          <label className={styles.label}>
            Email address
            <input
              name="email"
              type="email"
              required
              autoComplete="email"
              maxLength={254}
              className={styles.field}
              placeholder="you@example.com"
            />
          </label>
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          <span className={styles.legendNumber} aria-hidden="true">02</span>
          What do you need?
          <span className="font-normal text-subtle">(optional)</span>
        </legend>
        <div className={styles.chips}>
          {services.map((title) => (
            <label key={title} className={styles.chip}>
              <input type="radio" name="service" value={title} />
              <span>{title}</span>
            </label>
          ))}
        </div>
      </fieldset>

      <fieldset className={styles.fieldset}>
        <legend className={styles.legend}>
          <span className={styles.legendNumber} aria-hidden="true">03</span>
          Your message
        </legend>
        <label className={`${styles.label} mt-5`}>
          <span className="flex items-center justify-between gap-3">
            Project details
            <span className={styles.counter} aria-hidden="true">
              {messageLength.toLocaleString()} / {messageLimit.toLocaleString()}
            </span>
          </span>
          <textarea
            name="message"
            required
            rows={6}
            maxLength={messageLimit}
            onChange={(event) => setMessageLength(event.target.value.length)}
            className={styles.field}
            placeholder="Tell me about your project, goals, and timeline."
          />
        </label>
      </fieldset>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <button type="submit" className={styles.submit}>
          {copy.submitLabel || "Send message"}
          <LuSend aria-hidden="true" className="size-4" />
        </button>
        {!opened && copy.hint && <p className="text-sm leading-relaxed text-muted">{copy.hint}</p>}
      </div>

      <div aria-live="polite">
        {opened && (
          <p className={`${styles.success} mt-5 text-sm leading-relaxed`}>
            <LuCircleCheck aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-success" />
            {copy.successMessage.replaceAll("{email}", recipient)}
          </p>
        )}
      </div>
    </form>
  );
}
