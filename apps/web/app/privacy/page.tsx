import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd, privacyJsonLd } from "~/home/meetora/structured-data";
import {
  COMPANY_NAME,
  COMPANY_URL,
  PRIVACY_NOTICE_VERSION,
  SITE_NAME,
  SITE_ORIGIN,
  SUPPORT_EMAIL,
} from "~/home/meetora/site";
import { BOOK_HREF, CONTAINER, INK, PETROL, PETROL_TINT } from "~/home/meetora/theme";

const TITLE = "Privacy notice — Meetora";
const DESCRIPTION =
  "How Webxela's hosted Meetora instance uses personal data, under India DPDP Act 2023 and DPDP Rules 2025.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  metadataBase: new URL(SITE_ORIGIN),
  alternates: { canonical: `${SITE_ORIGIN}/privacy` },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${SITE_ORIGIN}/privacy`,
    siteName: SITE_NAME,
    type: "website",
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
  },
  robots: { index: true, follow: true },
};

export default function PrivacyPage() {
  return (
    <>
      <JsonLd data={privacyJsonLd()} />
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to privacy notice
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

        <main id="main" className={`${CONTAINER} max-w-3xl py-16 sm:py-24`}>
          <nav aria-label="Breadcrumb" className="text-[14px]" style={{ color: "rgb(7 42 51 / 0.65)" }}>
            <ol className="flex flex-wrap gap-2">
              <li>
                <Link href="/" className="underline-offset-2 hover:underline">
                  Home
                </Link>
              </li>
              <li aria-hidden>/</li>
              <li aria-current="page">Privacy notice</li>
            </ol>
          </nav>

          <h1 className="font-cal mt-8 text-[clamp(2rem,min(5vw,8vh),3.25rem)] leading-[1.08] tracking-[-0.04em]">
            Privacy notice
          </h1>
          <p className="mt-4 text-[16px] leading-relaxed" style={{ color: "rgb(7 42 51 / 0.75)" }}>
            This notice is for the hosted Meetora instance at meetora.webxela.com, run by {COMPANY_NAME}.
            Version {PRIVACY_NOTICE_VERSION}. It follows the India Digital Personal Data Protection Act, 2023
            and the DPDP Rules, 2025, and the basics of the EU GDPR where a visitor is in the EEA.
          </p>

          <article
            className="mt-12 space-y-10 text-[16px] leading-relaxed"
            style={{ color: "rgb(7 42 51 / 0.82)" }}>
            <Section title="Who we are">
              <p>
                {COMPANY_NAME} is the data fiduciary (controller) for this hosted product. Product name:{" "}
                {SITE_NAME}. Email:{" "}
                <a className="underline underline-offset-2" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>
                . Company site:{" "}
                <a className="underline underline-offset-2" href={COMPANY_URL}>
                  {COMPANY_URL}
                </a>
                .
              </p>
            </Section>

            <Section title="What each form collects, and why">
              <ul className="list-disc space-y-3 pl-5">
                <li>
                  <strong>Sign up.</strong> Email, username, password. Purpose: create an account so you can
                  run booking pages. Legal basis we rely on: your consent, and the contract to provide the
                  product.
                </li>
                <li>
                  <strong>Sign in.</strong> Email and password, or a calendar provider login. Purpose:
                  authenticate you.
                </li>
                <li>
                  <strong>Booking a meeting.</strong> Name, email, and any answers the host asks for. Purpose:
                  make the booking, send confirmations, and write the event to the calendars the host
                  connected.
                </li>
                <li>
                  <strong>Book a working session / contact.</strong> The details you send to {SUPPORT_EMAIL}{" "}
                  or through the public booking page. Purpose: answer you or run that meeting.
                </li>
              </ul>
            </Section>

            <Section title="How long we keep it">
              <p>
                Account data stays until you delete the account or ask us to erase it. Bookings stay as a
                record of the meeting unless the host or you ask us to delete them. Operational logs are kept
                only as long as we need them to run and secure the service. Emails that already left our mail
                provider sit in the recipient's inbox under that provider's rules.
              </p>
            </Section>

            <Section title="Who processes it, and where">
              <ul className="list-disc space-y-3 pl-5">
                <li>
                  <strong>{COMPANY_NAME}</strong> — this instance, including the PostgreSQL database it uses.
                </li>
                <li>
                  <strong>Vercel</strong> — hosts the website and application (United States and their edge
                  network).
                </li>
                <li>
                  <strong>Resend</strong> — sends booking and account email when this instance is configured
                  to use it.
                </li>
                <li>
                  <strong>Calendar and video companies the host connects</strong> (for example Google,
                  Microsoft, Zoom) — they receive the meeting details the host chose to send them. Those
                  companies are not chosen by the guest.
                </li>
              </ul>
              <p className="mt-3">
                We do not sell personal data. We do not use advertising cookies on the public marketing pages.
              </p>
            </Section>

            <Section title="Your rights">
              <p>You can:</p>
              <ul className="mt-2 list-disc space-y-2 pl-5">
                <li>ask for a copy of the personal data we hold about you (access)</li>
                <li>ask us to correct it</li>
                <li>ask us to erase it</li>
                <li>withdraw consent, where we relied on consent</li>
                <li>nominate someone who can exercise these rights if you die or are incapacitated</li>
                <li>raise a grievance with us, and then with the Data Protection Board of India</li>
              </ul>
              <p className="mt-3">
                If you are in the EEA you also have the right to object, to restrict processing, and to
                complain to your local supervisory authority. Email {SUPPORT_EMAIL} and we will handle the
                request.
              </p>
            </Section>

            <Section title="Grievance">
              <p>
                Write to{" "}
                <a className="underline underline-offset-2" href={`mailto:${SUPPORT_EMAIL}`}>
                  {SUPPORT_EMAIL}
                </a>{" "}
                with the subject “Privacy grievance”. We will acknowledge and work through it. If you are not
                satisfied, you may approach the Data Protection Board of India under the DPDP Act, 2023.
              </p>
            </Section>

            <Section title="Children">
              <p>
                Meetora is for people who can enter a contract. We do not knowingly create accounts for
                children. If you believe we have a child's data, email us and we will delete it.
              </p>
            </Section>

            <Section title="Breaches">
              <p>
                If personal data is compromised in a way the DPDP Rules require us to report, we will tell
                affected people and the Board as those rules require, and we will say what we are doing about
                it.
              </p>
            </Section>

            <Section title="Version">
              <p>
                This notice version is {PRIVACY_NOTICE_VERSION} (17 November 2026). When we change it we will
                update this page and the version string. Forms that collect personal data must record the
                version you agreed to.
              </p>
            </Section>
          </article>
        </main>

        <footer className="border-t py-8" style={{ borderColor: PETROL_TINT }}>
          <div
            className={`${CONTAINER} flex flex-wrap gap-x-5 gap-y-2 text-[13.5px]`}
            style={{ color: PETROL }}>
            <Link href="/" className="hover:underline">
              {SITE_NAME}
            </Link>
            <a href={COMPANY_URL} className="hover:underline">
              webxela.com
            </a>
            <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:underline">
              {SUPPORT_EMAIL}
            </a>
          </div>
        </footer>
      </div>
    </>
  );
}

function Section({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section>
      <h2 className="font-cal text-[1.35rem] tracking-[-0.03em]" style={{ color: INK }}>
        {title}
      </h2>
      <div className="mt-3 space-y-3">{children}</div>
    </section>
  );
}
