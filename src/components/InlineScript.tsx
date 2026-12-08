"use client";

/**
 * Renders an inline script that runs during HTML parsing (SSR) but is inert on the client.
 * On the server it is `text/javascript`, so the browser executes it before first paint.
 * On the client it is `text/plain`, which avoids React's "Encountered a script tag" warning;
 * `suppressHydrationWarning` covers the type mismatch.
 */
export default function InlineScript({ html }: { html: string }) {
  return (
    <script
      type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
      suppressHydrationWarning
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
