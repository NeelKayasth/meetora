import type { Metadata } from "next";
import Link from "next/link";

import { COMPARE_COLUMNS, COMPARE_DESCRIPTION, COMPARE_ROWS, COMPARE_TITLE } from "~/home/meetora/compare";
import { JsonLd, compareJsonLd } from "~/home/meetora/structured-data";
import { SITE_NAME, SITE_ORIGIN, SUPPORT_EMAIL } from "~/home/meetora/site";
import { BOOK_HREF, CONTAINER, INK, PETROL, PETROL_TINT } from "~/home/meetora/theme";

export const metadata: Metadata = {
  title: COMPARE_TITLE,
  description: COMPARE_DESCRIPTION,
  metadataBase: new URL(SITE_ORIGIN),
  alternates: { canonical: `${SITE_ORIGIN}/compare` },
  openGraph: {
    title: COMPARE_TITLE,
    description: COMPARE_DESCRIPTION,
    url: `${SITE_ORIGIN}/compare`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: COMPARE_TITLE,
    description: COMPARE_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function ComparePage() {
  return (
    <>
      <JsonLd data={compareJsonLd()} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to comparison
      </a>
      <div className="min-h-dvh bg-white" style={{ color: INK }}>
        <header className="border-b bg-white" style={{ borderColor: PETROL_TINT }}>
          <div className={`${CONTAINER} flex items-center justify-between gap-4 py-4`}>
            <Link href="/" className="flex min-h-8 items-center" aria-label="Meetora home">
              <img src="/meetora-logo.svg" alt="Meetora" className="h-8 w-auto" />
            </Link>
            <nav aria-label="Site" className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/get"
                className="hidden min-h-10 items-center rounded-full px-4 py-2 text-[14px] sm:inline-flex"
                style={{ color: PETROL }}>
                Get Meetora
              </Link>
              <Link
                href={BOOK_HREF}
                className="inline-flex min-h-10 items-center rounded-full px-5 text-[14px] text-white"
                style={{ background: PETROL }}>
                Book a working session
              </Link>
            </nav>
          </div>
        </header>

        <main id="main" className={`${CONTAINER} py-16 sm:py-24`}>
          <nav aria-label="Breadcrumb" className="text-[14px]" style={{ color: "rgb(7 42 51 / 0.65)" }}>
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="underline-offset-2 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">Compare</li>
            </ol>
          </nav>

          <h1 className="font-cal mt-8 max-w-4xl text-[clamp(2rem,min(5vw,8vh),3.5rem)] leading-[1.08] tracking-[-0.04em]">
            Meetora next to hosted booking tools.
          </h1>
          <p className="mt-5 max-w-2xl text-[18px] leading-relaxed" style={{ color: "rgb(7 42 51 / 0.75)" }}>
            {COMPARE_DESCRIPTION} Meetora prices are not published. Other columns describe the usual product,
            not a quote.
          </p>

          <div className="mt-12 overflow-x-auto rounded-[28px] border" style={{ borderColor: PETROL_TINT }}>
            <table className="w-full min-w-[52rem] border-collapse text-left text-[14.5px]">
              <caption className="sr-only">Feature comparison</caption>
              <thead style={{ background: PETROL, color: "white" }}>
                <tr>
                  <th scope="col" className="px-5 py-4 font-medium">
                    Capability
                  </th>
                  {COMPARE_COLUMNS.map((col) => (
                    <th key={col} scope="col" className="px-5 py-4 font-medium">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {COMPARE_ROWS.map((row) => (
                  <tr key={row.label} className="border-t" style={{ borderColor: PETROL_TINT }}>
                    <th scope="row" className="px-5 py-4 font-medium" style={{ color: INK }}>
                      {row.label}
                    </th>
                    {row.values.map((cell, i) => (
                      <td
                        key={`${row.label}-${i}`}
                        className="px-5 py-4"
                        style={{ color: "rgb(7 42 51 / 0.78)" }}>
                        {cell}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <p className="mt-6 max-w-3xl text-[14px]" style={{ color: "rgb(7 42 51 / 0.55)" }}>
            Hosted Meetora bookings sit in Webxela’s PostgreSQL database. Self-host bookings sit in the
            Postgres you run. Typical booking SaaS keeps records in that company’s cloud.
          </p>

          <div className="mt-12 flex flex-wrap gap-3">
            <Link
              href={BOOK_HREF}
              className="inline-flex min-h-12 items-center rounded-full px-6 text-[15px] text-white"
              style={{ background: PETROL }}>
              Book a working session
            </Link>
            <Link
              href="/get"
              className="inline-flex min-h-12 items-center rounded-full border px-6 text-[15px]"
              style={{ borderColor: PETROL, color: PETROL }}>
              How to get Meetora
            </Link>
          </div>
        </main>

        <footer className="border-t py-8" style={{ borderColor: PETROL_TINT }}>
          <div className={`${CONTAINER} flex flex-wrap gap-x-5 gap-y-2 text-[13.5px]`} style={{ color: PETROL }}>
            <Link href="/" className="inline-flex min-h-8 items-center hover:underline">
              {SITE_NAME}
            </Link>
            <Link href="/get" className="inline-flex min-h-8 items-center hover:underline">
              Get Meetora
            </Link>
            <Link href="/privacy" className="inline-flex min-h-8 items-center hover:underline">
              Privacy
            </Link>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="inline-flex min-h-8 items-center hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}
