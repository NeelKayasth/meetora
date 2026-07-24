import type { Metadata } from "next";
import Link from "next/link";

import { JsonLd, getJsonLd } from "~/home/meetora/structured-data";
import {
  COMPANY_NAME,
  GET_DESCRIPTION,
  GET_TITLE,
  SITE_NAME,
  SITE_ORIGIN,
  SUPPORT_EMAIL,
} from "~/home/meetora/site";
import { BOOK_HREF, CONTAINER, INK, PETROL, PETROL_TINT } from "~/home/meetora/theme";

export const metadata: Metadata = {
  title: GET_TITLE,
  description: GET_DESCRIPTION,
  metadataBase: new URL(SITE_ORIGIN),
  alternates: { canonical: `${SITE_ORIGIN}/get` },
  openGraph: {
    title: GET_TITLE,
    description: GET_DESCRIPTION,
    url: `${SITE_ORIGIN}/get`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: GET_TITLE,
    description: GET_DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

const ACCESS = [
  { label: "Product homepage", href: "/", text: "meetora.webxela.com" },
  { label: "Sign in", href: "/auth/login", text: "meetora.webxela.com/auth/login" },
  { label: "Create an account", href: "/signup", text: "meetora.webxela.com/signup" },
  { label: "Book a working session", href: BOOK_HREF, text: "meetora.webxela.com/team/yatri-cloud" },
];

const SETUP = [
  {
    title: "Book a working session",
    text: "We go through a booking on your domain and look at how Meetora would sit with your calendars.",
  },
  {
    title: "Sign in on this instance",
    text: "The hosted product is already live. Create an account or use the login you were given.",
  },
  {
    title: "Connect calendars",
    text: "Meetora talks only to the calendar and video services you connect. Bookings land in both calendars.",
  },
];

export default function GetPage() {
  return (
    <>
      <JsonLd data={getJsonLd()} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to how you get Meetora
      </a>
      <div className="min-h-dvh bg-white" style={{ color: INK }}>
        <header className="border-b bg-white" style={{ borderColor: PETROL_TINT }}>
          <div className={`${CONTAINER} flex items-center justify-between gap-4 py-4`}>
            <Link href="/" className="flex min-h-8 items-center" aria-label="Meetora home">
              <img src="/meetora-logo.svg" alt="Meetora" className="h-8 w-auto" />
            </Link>
            <nav aria-label="Site" className="flex items-center gap-2 sm:gap-3">
              <Link
                href="/auth/login"
                className="inline-flex min-h-10 items-center rounded-full px-4 py-2 text-[14px]"
                style={{ color: PETROL }}>
                Sign in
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
              <li aria-current="page">Get Meetora</li>
            </ol>
          </nav>

          <h1 className="font-cal mt-8 max-w-4xl text-[clamp(2rem,min(5vw,8vh),3.5rem)] leading-[1.08] tracking-[-0.04em]">
            Hosted by {COMPANY_NAME}, or run it yourself.
          </h1>
          <p className="mt-5 max-w-2xl text-[18px] leading-relaxed" style={{ color: "rgb(7 42 51 / 0.75)" }}>
            {GET_DESCRIPTION}
          </p>

          <section aria-labelledby="tracks" className="mt-16 grid gap-4 lg:grid-cols-2">
            <h2 id="tracks" className="sr-only">
              Ways to get Meetora
            </h2>
            <article className="flex flex-col justify-between rounded-[28px] p-8 text-white sm:p-10" style={{ background: PETROL }}>
              <div>
                <p className="font-mono text-[13px] text-white/55">Hosted</p>
                <h3 className="mt-3 text-[26px] tracking-[-0.03em]">{COMPANY_NAME} runs this instance</h3>
                <p className="mt-3 text-[16px] leading-relaxed text-white/70">
                  Live at meetora.webxela.com. No public price list. Book a working session or email{" "}
                  {SUPPORT_EMAIL}.
                </p>
              </div>
              <Link
                href={BOOK_HREF}
                className="mt-8 inline-flex min-h-12 w-fit items-center rounded-full bg-[#FF8A6B] px-6 text-[15px] text-[#072A33]">
                Book a working session
              </Link>
            </article>
            <article
              className="flex flex-col justify-between rounded-[28px] border p-8 sm:p-10"
              style={{ borderColor: PETROL_TINT }}>
              <div>
                <p className="font-mono text-[13px]" style={{ color: "rgb(7 42 51 / 0.55)" }}>
                  Self-host
                </p>
                <h3 className="mt-3 text-[26px] tracking-[-0.03em]">MIT license, your server</h3>
                <p className="mt-3 text-[16px] leading-relaxed" style={{ color: "rgb(7 42 51 / 0.7)" }}>
                  No licence key. Bookings sit in the Postgres you run. You generate the session and
                  encryption secrets.
                </p>
              </div>
              <Link
                href="/signup"
                className="mt-8 inline-flex min-h-12 w-fit items-center rounded-full border px-6 text-[15px]"
                style={{ borderColor: PETROL, color: PETROL }}>
                Create an account
              </Link>
            </article>
          </section>

          <section aria-labelledby="setup" className="mt-20 max-w-3xl">
            <h2 id="setup" className="font-cal text-[1.7rem] tracking-[-0.03em]">
              Setup
            </h2>
            <ol className="mt-8 space-y-8">
              {SETUP.map((step, index) => (
                <li key={step.title} className="grid grid-cols-[2.5rem_minmax(0,1fr)] gap-4">
                  <span
                    className="flex h-10 w-10 items-center justify-center rounded-full font-mono text-[14px] text-white"
                    style={{ background: PETROL }}>
                    {index + 1}
                  </span>
                  <span>
                    <span className="block text-[18px] tracking-[-0.01em]">{step.title}</span>
                    <span className="mt-1 block text-[15.5px] leading-relaxed" style={{ color: "rgb(7 42 51 / 0.7)" }}>
                      {step.text}
                    </span>
                  </span>
                </li>
              ))}
            </ol>
          </section>

          <section aria-labelledby="urls" className="mt-20">
            <h2 id="urls" className="font-cal text-[1.7rem] tracking-[-0.03em]">
              Access URLs
            </h2>
            <ul className="mt-8 divide-y overflow-hidden rounded-[28px] border" style={{ borderColor: PETROL_TINT }}>
              {ACCESS.map((row) => (
                <li
                  key={row.label}
                  className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                  <span className="text-[16px]">{row.label}</span>
                  <Link
                    href={row.href}
                    className="inline-flex min-h-8 items-center font-mono text-[14px] hover:underline sm:text-[14.5px]"
                    style={{ color: PETROL }}>
                    {row.text}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        </main>

        <footer className="border-t py-8" style={{ borderColor: PETROL_TINT }}>
          <div className={`${CONTAINER} flex flex-wrap gap-x-5 gap-y-2 text-[13.5px]`} style={{ color: PETROL }}>
            <Link href="/" className="inline-flex min-h-8 items-center hover:underline">
              {SITE_NAME}
            </Link>
            <Link href="/compare" className="inline-flex min-h-8 items-center hover:underline">
              Compare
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
