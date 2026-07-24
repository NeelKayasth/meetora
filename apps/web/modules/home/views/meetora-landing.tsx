"use client";

import {
  ArrowRight,
  ArrowUpRight,
  BriefcaseBusiness,
  Building2,
  CalendarDays,
  Database,
  EyeOff,
  KeyRound,
  ListChecks,
  type LucideIcon,
  Rss,
  Scale,
  ShieldCheck,
  UserRound,
  Video,
  Webhook,
} from "lucide-react";
import Link from "next/link";
import { BookingDemo } from "../meetora/BookingDemo";
import { type BrandId, BrandMark } from "../meetora/BrandMark";
import { COMPARE_COLUMNS, COMPARE_ROWS } from "../meetora/compare";
import { COPY } from "../meetora/copy";
import { MeetoraFaq } from "../meetora/Faq";
import { Marquee, Reveal, Stagger, StaggerItem, WordReveal } from "../meetora/primitives";
import { BG, BOOK_HREF, CONTAINER, CORAL, CORAL_ON_WHITE, INK, PETROL, PETROL_TINT } from "../meetora/theme";
import {
  BufferTile,
  ConfirmTile,
  EmailVisual,
  EmbedVisual,
  FreeTimesVisual,
  IntegrationOrbit,
  LimitTile,
  NoticeTile,
  RecurringTile,
  SeatsTile,
  ShareLinkVisual,
  SyncVisual,
  TimezoneVisual,
} from "../meetora/visuals";

const LOGO_STRIP: { id: BrandId; name: string }[] = [
  { id: "googleCalendar", name: "Google Calendar" },
  { id: "microsoft", name: "Outlook Calendar" },
  { id: "apple", name: "Apple Calendar" },
  { id: "zoho", name: "Zoho Calendar" },
  { id: "googleMeet", name: "Google Meet" },
  { id: "zoom", name: "Zoom" },
  { id: "microsoft", name: "Microsoft Teams" },
  { id: "webex", name: "Webex" },
  { id: "jitsi", name: "Jitsi" },
  { id: "stripe", name: "Stripe" },
  { id: "paypal", name: "PayPal" },
  { id: "zapier", name: "Zapier" },
  { id: "make", name: "Make" },
  { id: "n8n", name: "n8n" },
  { id: "hubspot", name: "HubSpot" },
];

type Integration = { name: string } & ({ brand: BrandId } | { icon: LucideIcon });
const INTEGRATIONS: { group: string; items: Integration[] }[] = [
  {
    group: "Calendars",
    items: [
      { name: "Google Calendar", brand: "googleCalendar" },
      { name: "Outlook Calendar", brand: "microsoft" },
      { name: "Apple Calendar", brand: "apple" },
      { name: "Zoho Calendar", brand: "zoho" },
      { name: "CalDAV", icon: CalendarDays },
      { name: "ICS feeds", icon: Rss },
    ],
  },
  {
    group: "Video",
    items: [
      { name: "Google Meet", brand: "googleMeet" },
      { name: "Zoom", brand: "zoom" },
      { name: "Microsoft Teams", brand: "microsoft" },
      { name: "Webex", brand: "webex" },
      { name: "Jitsi", brand: "jitsi" },
      { name: "Daily video rooms", icon: Video },
    ],
  },
  {
    group: "Payments",
    items: [
      { name: "Stripe", brand: "stripe" },
      { name: "PayPal", brand: "paypal" },
    ],
  },
  {
    group: "Automation and CRM",
    items: [
      { name: "Zapier", brand: "zapier" },
      { name: "Make", brand: "make" },
      { name: "n8n", brand: "n8n" },
      { name: "HubSpot", brand: "hubspot" },
      { name: "Webhooks", icon: Webhook },
    ],
  },
];

const RULES = [
  { title: "Buffer time", text: "A gap before and after each meeting.", Visual: BufferTile },
  { title: "Minimum notice", text: "No bookings too close to now.", Visual: NoticeTile },
  { title: "Booking limits", text: "A cap per day or per week.", Visual: LimitTile },
  { title: "Requires confirmation", text: "You approve each request first.", Visual: ConfirmTile },
  { title: "Recurring events", text: "Book a weekly series in one go.", Visual: RecurringTile },
  { title: "Seats", text: "Several people in one slot.", Visual: SeatsTile },
];
const RULE_SPANS = ["lg:col-span-2", "", "", "lg:col-span-2", "lg:col-span-2", ""];

const AUDIENCE_ICONS: LucideIcon[] = [UserRound, Building2, BriefcaseBusiness, ShieldCheck];

const OWNERSHIP: { icon: LucideIcon; title: string; text: string }[] = [
  {
    icon: Database,
    title: "Your Postgres",
    text: "Bookings, users and settings sit in PostgreSQL 13 or later.",
  },
  { icon: KeyRound, title: "Your keys", text: "You generate the session and encryption secrets." },
  { icon: Scale, title: "MIT License", text: "No licence key. Run it on a server you control." },
];

export default function MeetoraLanding() {
  return (
    <div className="relative min-h-dvh overflow-x-hidden bg-white font-sans" style={{ color: INK }}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-white focus:px-4 focus:py-2">
        Skip to content
      </a>
      <SiteHeader />
      <main id="main">
        <Hero />
        <LogoBand />
        <ShareSection />
        <FreeTimesSection />
        <TimezoneSection />
        <SyncSection />
        <EmailSection />
        <RulesSection />
        <EmbedSection />
        <IntegrationsSection />
        <AudiencesSection />
        <OwnershipSection />
        <AccessSection />
        <CompareSection />
        <GetSection />
        <FaqSection />
        <CtaBand />
      </main>
    </div>
  );
}

function SiteHeader() {
  return (
    <header
      className="sticky top-0 z-30 border-b bg-white/85 backdrop-blur-md"
      style={{ borderColor: PETROL_TINT }}>
      <div className={`${CONTAINER} flex items-center justify-between gap-4 py-4`}>
        <Link href="/" className="flex items-center" aria-label="Meetora">
          <img src="/meetora-logo.svg" alt="Meetora" className="h-8 w-auto" />
        </Link>
        <nav aria-label="Primary" className="flex items-center gap-2 sm:gap-3">
          <Link
            href="/compare"
            className="hidden min-h-10 items-center rounded-full px-4 py-2 text-[14px] hover:bg-[#0B3C49]/5 lg:inline-flex"
            style={{ color: PETROL }}>
            Compare
          </Link>
          <Link
            href="/get"
            className="hidden min-h-10 items-center rounded-full px-4 py-2 text-[14px] hover:bg-[#0B3C49]/5 sm:inline-flex"
            style={{ color: PETROL }}>
            Get Meetora
          </Link>
          <Link
            href="/auth/login"
            className="inline-flex min-h-10 items-center rounded-full px-4 py-2 text-[14px] hover:bg-[#0B3C49]/5"
            style={{ color: PETROL }}>
            Sign in
          </Link>
          <Link
            href={BOOK_HREF}
            className="inline-flex min-h-10 items-center rounded-full px-5 text-[14px] text-white transition-opacity hover:opacity-90"
            style={{ background: PETROL }}>
            Book a working session
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Eyebrow({ n, label, dark = false }: { n: string; label: string; dark?: boolean }) {
  return (
    <p
      className={`flex items-center gap-3 font-mono text-[13px] ${dark ? "text-white/60" : "text-[#072A33]/55"}`}>
      <span style={{ color: dark ? CORAL : CORAL_ON_WHITE }}>{n}</span>
      <span className={`h-px w-8 ${dark ? "bg-white/25" : "bg-[#072A33]/20"}`} />
      {label}
    </p>
  );
}

function Heading({
  id,
  lead,
  accent,
  dark = false,
  className = "",
}: {
  id: string;
  lead: string;
  accent: string;
  dark?: boolean;
  className?: string;
}) {
  return (
    <h2
      id={id}
      className={`font-cal text-[clamp(2.2rem,min(5.2vw,9vh),4.25rem)] font-normal leading-[1.02] tracking-[-0.04em] ${
        dark ? "text-white" : ""
      } ${className}`}
      style={dark ? undefined : { color: INK }}>
      {lead} <span style={{ color: dark ? CORAL : CORAL_ON_WHITE }}>{accent}</span>
    </h2>
  );
}

function Lede({
  children,
  dark = false,
  className = "",
}: {
  children: React.ReactNode;
  dark?: boolean;
  className?: string;
}) {
  return (
    <p
      className={`mt-6 max-w-md text-[18px] leading-relaxed ${dark ? "text-white/70" : "text-[#072A33]/70"} ${className}`}>
      {children}
    </p>
  );
}

function Split({
  id,
  n,
  label,
  lead,
  accent,
  text,
  visual,
  flip = false,
  bg,
  extra,
}: {
  id: string;
  n: string;
  label: string;
  lead: string;
  accent: string;
  text: string;
  visual: React.ReactNode;
  flip?: boolean;
  bg: string;
  extra?: React.ReactNode;
}) {
  return (
    <section aria-labelledby={id} className="py-24 sm:py-36" style={{ background: bg }}>
      <div className={`${CONTAINER} grid items-center gap-14 lg:grid-cols-2 lg:gap-24`}>
        <Reveal className={flip ? "lg:order-2" : ""}>
          <Eyebrow n={n} label={label} />
          <Heading id={id} lead={lead} accent={accent} className="mt-6" />
          <Lede>{text}</Lede>
          {extra}
        </Reveal>
        <Reveal delay={0.12} className={`min-w-0 ${flip ? "lg:order-1" : ""}`}>
          {visual}
        </Reveal>
      </div>
    </section>
  );
}

function Hero() {
  return (
    <section
      className="relative overflow-hidden pb-20 pt-16 sm:pb-28 sm:pt-24"
      style={{
        background: BG,
        backgroundImage:
          "linear-gradient(rgb(11 60 73 / 0.06) 1px, transparent 1px), linear-gradient(90deg, rgb(11 60 73 / 0.06) 1px, transparent 1px)",
        backgroundSize: "60px 60px",
      }}>
      <div className={`${CONTAINER} grid items-center gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16`}>
        <div className="min-w-0">
          <Reveal className="flex flex-wrap items-center gap-4">
            <img
              src="/meetora-logo.svg"
              alt="Meetora"
              width={162}
              height={40}
              className="h-9 w-auto sm:h-10"
            />
            <span
              className="rounded-full border bg-white px-3 py-1 text-[13px]"
              style={{ borderColor: PETROL_TINT, color: "rgb(7 42 51 / 0.7)" }}>
              {COPY.status}
            </span>
          </Reveal>
          <WordReveal
            as="h1"
            text={COPY.tagline}
            accentFrom={5}
            delay={0.1}
            className="font-cal mt-7 text-[clamp(2.5rem,min(5.2vw,9vh),4.9rem)] font-normal leading-[1.02] tracking-[-0.04em] text-[#072A33]"
          />
          <Reveal delay={0.25}>
            <p
              className="mt-7 max-w-lg text-[18px] leading-relaxed sm:text-[20px]"
              style={{ color: "rgb(7 42 51 / 0.75)" }}>
              {COPY.oneLine}
            </p>
            <div className="mt-9 flex flex-wrap gap-3">
              <Link
                href={BOOK_HREF}
                className="inline-flex min-h-12 items-center rounded-full px-6 text-[15px] text-white transition-opacity hover:opacity-90"
                style={{ background: PETROL }}>
                Book a working session
              </Link>
              <a
                href="#share"
                className="inline-flex min-h-12 items-center gap-2 rounded-full border bg-white px-6 text-[15px] transition-colors hover:bg-white/60"
                style={{ borderColor: PETROL, color: PETROL }}>
                See how it works <ArrowRight aria-hidden className="h-4 w-4" />
              </a>
            </div>
            <p className="mt-8 font-mono text-[13px]" style={{ color: "rgb(7 42 51 / 0.55)" }}>
              meetora.webxela.com
            </p>
          </Reveal>
        </div>

        <Reveal delay={0.15} className="min-w-0">
          <BookingDemo />
        </Reveal>
      </div>
    </section>
  );
}

function LogoBand() {
  return (
    <section
      aria-label="Services Meetora connects to"
      className="py-8 sm:py-10"
      style={{ background: PETROL }}>
      <Marquee seconds={45}>
        {LOGO_STRIP.map((l, i) => (
          <span
            key={`${l.name}-${i}`}
            className="mx-2 flex items-center gap-2.5 rounded-full bg-white/[0.07] py-2 pl-2 pr-4 text-[15px] text-white/85">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-white">
              <BrandMark id={l.id} size={17} decorative />
            </span>
            {l.name}
          </span>
        ))}
      </Marquee>
    </section>
  );
}

function ShareSection() {
  return (
    <div id="share" className="scroll-mt-20">
      <Split
        id="share-title"
        n="01"
        label="Share"
        lead="Send one"
        accent="link."
        text="Each event type has its own booking page. Paste the link wherever you already talk to people."
        visual={<ShareLinkVisual />}
        bg="#fff"
      />
    </div>
  );
}

function FreeTimesSection() {
  return (
    <section aria-labelledby="free-title" className="py-24 sm:py-36" style={{ background: BG }}>
      <div className={CONTAINER}>
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow n="02" label="Availability" />
          <Heading id="free-title" lead="Only free times" accent="show up." className="mt-6" />
          <Lede className="mx-auto">
            Meetora checks every connected calendar and offers what is open inside your working hours.
          </Lede>
        </Reveal>
        <Reveal delay={0.1} className="mt-14 sm:mt-20">
          <FreeTimesVisual />
        </Reveal>
        <Reveal delay={0.15}>
          <p className="mx-auto mt-10 max-w-xl text-center text-[15.5px] text-[#072A33]/60">
            Date overrides, out of office and travel schedules change the hours for the days they cover.
          </p>
        </Reveal>
      </div>
    </section>
  );
}

function TimezoneSection() {
  return (
    <Split
      id="tz-title"
      n="03"
      label="Timezones"
      lead="Shown in their"
      accent="local time."
      text="Invitees see the slots in their own timezone, and you see the booking in yours."
      visual={<TimezoneVisual />}
      flip
      bg="#fff"
    />
  );
}

function SyncSection() {
  return (
    <section
      aria-labelledby="sync-title"
      className="relative overflow-hidden py-24 text-white sm:py-36"
      style={{ background: PETROL }}>
      <div
        aria-hidden
        className="absolute inset-0"
        style={{
          backgroundImage:
            "linear-gradient(rgb(255 255 255 / 0.04) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.04) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />
      <div className={`${CONTAINER} relative`}>
        <Reveal className="max-w-3xl">
          <Eyebrow n="04" label="Calendar sync" dark />
          <Heading id="sync-title" lead="It lands in" accent="both calendars." dark className="mt-6" />
          <Lede dark>
            The event goes into the calendar you choose. The invitee gets an invite with the video link.
          </Lede>
        </Reveal>
        <div className="mt-16 sm:mt-20">
          <SyncVisual />
        </div>
      </div>
    </section>
  );
}

function EmailSection() {
  return (
    <Split
      id="email-title"
      n="05"
      label="After booking"
      lead="Everyone gets"
      accent="the details."
      text="Confirmation emails carry the time, the video link and links to reschedule or cancel."
      visual={<EmailVisual />}
      bg={BG}
    />
  );
}

function RulesSection() {
  return (
    <section aria-labelledby="rules-title" className="bg-white py-24 sm:py-36">
      <div className={CONTAINER}>
        <Reveal className="max-w-3xl">
          <Eyebrow n="06" label="Rules" />
          <Heading id="rules-title" lead="Set the rules" accent="per event." className="mt-6" />
        </Reveal>
        <Stagger className="mt-14 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {RULES.map((r, i) => (
            <StaggerItem
              key={r.title}
              className={`flex flex-col justify-between gap-8 rounded-[28px] border p-7 sm:p-9 ${RULE_SPANS[i]}`}
              style={{ borderColor: PETROL_TINT }}>
              <r.Visual />
              <div>
                <h3 className="text-[22px] tracking-[-0.02em]" style={{ color: INK }}>
                  {r.title}
                </h3>
                <p className="mt-1.5 text-[15.5px] text-[#072A33]/65">{r.text}</p>
              </div>
            </StaggerItem>
          ))}
        </Stagger>
      </div>
    </section>
  );
}

function EmbedSection() {
  return (
    <Split
      id="embed-title"
      n="07"
      label="Your website"
      lead="Booking on"
      accent="your own site."
      text="Embed a booking page inline, or open it as a pop-up from any button."
      visual={<EmbedVisual />}
      flip
      bg={BG}
      extra={
        <ul className="mt-8 space-y-3 text-[15.5px] text-[#072A33]/70">
          <li className="flex items-center gap-3">
            <EyeOff aria-hidden className="h-4 w-4 shrink-0" style={{ color: PETROL }} /> Hidden events and
            private links
          </li>
          <li className="flex items-center gap-3">
            <ListChecks aria-hidden className="h-4 w-4 shrink-0" style={{ color: PETROL }} /> Booking
            questions you choose
          </li>
        </ul>
      }
    />
  );
}

function IntegrationsSection() {
  return (
    <section aria-labelledby="int-title" className="overflow-hidden bg-white py-24 sm:py-36">
      <div className={CONTAINER}>
        <Reveal className="mx-auto flex max-w-3xl flex-col items-center text-center">
          <Eyebrow n="08" label="Integrations" />
          <Heading id="int-title" lead="Connects to" accent="what you use." className="mt-6" />
          <Lede className="mx-auto">Each one is switched on with your own API credentials.</Lede>
        </Reveal>
        <Reveal delay={0.1} className="mt-12 sm:mt-16">
          <IntegrationOrbit />
        </Reveal>
        <div
          className="mt-14 grid gap-10 border-t pt-12 sm:grid-cols-2 lg:grid-cols-4"
          style={{ borderColor: PETROL_TINT }}>
          {INTEGRATIONS.map((g) => (
            <Reveal key={g.group}>
              <h3 className="text-[17px]" style={{ color: INK }}>
                {g.group}
              </h3>
              <ul className="mt-4 space-y-3">
                {g.items.map((it) => (
                  <li key={it.name} className="flex items-center gap-3 text-[15px] text-[#072A33]/70">
                    {"brand" in it ? (
                      <span aria-hidden className="flex">
                        <BrandMark id={it.brand} size={18} decorative />
                      </span>
                    ) : (
                      <it.icon aria-hidden className="h-[18px] w-[18px]" style={{ color: PETROL }} />
                    )}
                    {it.name}
                  </li>
                ))}
              </ul>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}

function AudiencesSection() {
  return (
    <section aria-labelledby="aud-title" className="py-24 sm:py-36" style={{ background: BG }}>
      <div className={CONTAINER}>
        <Reveal className="max-w-3xl">
          <Eyebrow n="09" label="Who it is for" />
          <Heading id="aud-title" lead="Built for people who" accent="take meetings." className="mt-6" />
        </Reveal>
        <Stagger className="mt-14 grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {COPY.audiences.map((a, i) => {
            const Icon = AUDIENCE_ICONS[i];
            return (
              <StaggerItem
                key={a.who}
                className="group flex min-h-[300px] flex-col justify-between rounded-[28px] bg-white p-7 transition-colors duration-300 hover:bg-[#0B3C49] sm:p-8">
                <span
                  className="flex h-14 w-14 items-center justify-center rounded-2xl transition-colors duration-300 group-hover:bg-white/10 group-hover:text-[#FF8A6B]"
                  style={{ background: PETROL_TINT, color: PETROL }}>
                  <Icon aria-hidden className="h-6 w-6" />
                </span>
                <div>
                  <h3
                    className="text-[22px] leading-tight tracking-[-0.02em] transition-colors duration-300 group-hover:text-white"
                    style={{ color: INK }}>
                    {a.who}
                  </h3>
                  <p className="mt-3 text-[15.5px] leading-relaxed text-[#072A33]/65 transition-colors duration-300 group-hover:text-white/70">
                    {a.use}
                  </p>
                </div>
              </StaggerItem>
            );
          })}
        </Stagger>
      </div>
    </section>
  );
}

function OwnershipSection() {
  return (
    <section aria-labelledby="own-title" className="py-24 text-white sm:py-36" style={{ background: INK }}>
      <div className={`${CONTAINER} grid items-center gap-14 lg:grid-cols-2 lg:gap-24`}>
        <Reveal>
          <Eyebrow n="10" label="Self-hosted" dark />
          <Heading
            id="own-title"
            lead="Your bookings live in"
            accent="your own database."
            dark
            className="mt-6"
          />
          <Lede dark>Meetora runs from a Docker image on a server you control.</Lede>
          <ul className="mt-10 space-y-6">
            {OWNERSHIP.map((o) => (
              <li key={o.title} className="flex gap-4">
                <o.icon aria-hidden className="mt-1 h-5 w-5 shrink-0" style={{ color: CORAL }} />
                <div>
                  <p className="text-[18px]">{o.title}</p>
                  <p className="mt-1 text-[15.5px] leading-relaxed text-white/60">{o.text}</p>
                </div>
              </li>
            ))}
          </ul>
        </Reveal>
        <Reveal delay={0.12} className="min-w-0">
          <StackDiagram />
        </Reveal>
      </div>
    </section>
  );
}

function StackNode({ label, sub, logos }: { label: string; sub: string; logos: BrandId[] }) {
  return (
    <div className="flex items-center gap-4 rounded-[18px] bg-white/[0.06] px-5 py-4">
      <div className="flex shrink-0 gap-1.5">
        {logos.map((id) => (
          <span key={id} className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
            <BrandMark id={id} size={20} />
          </span>
        ))}
      </div>
      <div className="min-w-0">
        <p className="text-[16px]">{label}</p>
        <p className="text-[13.5px] text-white/55">{sub}</p>
      </div>
    </div>
  );
}

function StackArrow() {
  return <div aria-hidden className="ml-9 h-7 w-px" style={{ background: CORAL }} />;
}

function StackDiagram() {
  return (
    <figure className="rounded-[28px] p-5 sm:p-8" style={{ background: PETROL }}>
      <figcaption className="sr-only">
        Invitees reach the Meetora app, which runs from a Docker image and stores data in your PostgreSQL
        database. It calls only the calendar and video services you connect.
      </figcaption>
      <div className="flex flex-col">
        <div className="flex items-center gap-4 rounded-[18px] border border-dashed border-white/20 px-5 py-4">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-white/10">
            <UserRound aria-hidden className="h-5 w-5 text-white/80" />
          </span>
          <div>
            <p className="text-[16px]">Invitee opens your link</p>
            <p className="text-[13.5px] text-white/55">Any browser, no account needed</p>
          </div>
        </div>
        <StackArrow />
        <StackNode label="Meetora" sub="Next.js app in a Docker container" logos={["docker", "nextjs"]} />
        <StackArrow />
        <StackNode label="Your PostgreSQL" sub="Bookings, users, settings" logos={["postgresql"]} />
      </div>
      <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/10 pt-6">
        <span className="mr-1 text-[13px] text-white/60">Calls only what you connect</span>
        {(["googleCalendar", "microsoft", "zoom", "stripe"] as const).map((id) => (
          <span key={id} className="flex h-8 w-8 items-center justify-center rounded-lg bg-white">
            <BrandMark id={id} size={16} />
          </span>
        ))}
      </div>
    </figure>
  );
}

function AccessSection() {
  const rows = [
    { label: "Product", href: "https://meetora.webxela.com", text: "meetora.webxela.com" },
    { label: "Sign in", href: "/auth/login", text: "/auth/login" },
    { label: "Create an account", href: "/signup", text: "/signup" },
    { label: "Book a working session", href: BOOK_HREF, text: "/team/yatri-cloud" },
  ];
  return (
    <section aria-labelledby="access-title" className="bg-white py-24 sm:py-36">
      <div className={CONTAINER}>
        <Reveal className="max-w-3xl">
          <Eyebrow n="11" label="Access" />
          <Heading id="access-title" lead="Live URLs" accent="for this instance." className="mt-6" />
          <Lede>This hosted product is already running. These are the public addresses.</Lede>
        </Reveal>
        <div className="mt-12 overflow-hidden rounded-[28px] border" style={{ borderColor: PETROL_TINT }}>
          <Stagger className="divide-y divide-[#E3EEEF]">
            {rows.map((row) => (
              <StaggerItem
                key={row.label}
                className="flex flex-col gap-1 px-6 py-5 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <p className="text-[16px]" style={{ color: INK }}>
                  {row.label}
                </p>
                <Link
                  href={row.href}
                  className="inline-flex min-h-8 items-center font-mono text-[14.5px] hover:underline"
                  style={{ color: PETROL }}>
                  {row.text}
                </Link>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </div>
    </section>
  );
}

function CompareSection() {
  const preview = COMPARE_ROWS.slice(0, 5);
  return (
    <section aria-labelledby="compare-title" className="py-24 sm:py-36" style={{ background: BG }}>
      <div className={CONTAINER}>
        <Reveal className="flex max-w-3xl flex-col gap-6 lg:max-w-none lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <Eyebrow n="12" label="Compared" />
            <Heading id="compare-title" lead="Next to hosted" accent="booking tools." className="mt-6" />
            <Lede>Your calendars, team scheduling, and the option to run it on a server you control.</Lede>
          </div>
          <Link
            href="/compare"
            className="inline-flex min-h-12 shrink-0 items-center gap-2 rounded-full border px-6 text-[15px]"
            style={{ borderColor: PETROL, color: PETROL }}>
            Full comparison <ArrowRight aria-hidden className="h-4 w-4" />
          </Link>
        </Reveal>
        <div className="mt-12 overflow-x-auto rounded-[28px] border bg-white" style={{ borderColor: PETROL_TINT }}>
          <table className="w-full min-w-[48rem] border-collapse text-left text-[14px]">
            <caption className="sr-only">Short comparison</caption>
            <thead>
              <tr>
                <th scope="col" className="px-5 py-4 font-medium" style={{ color: INK }}>
                  Capability
                </th>
                {COMPARE_COLUMNS.map((col) => (
                  <th key={col} scope="col" className="px-5 py-4 font-medium" style={{ color: INK }}>
                    {col}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {preview.map((row) => (
                <tr key={row.label} className="border-t" style={{ borderColor: PETROL_TINT }}>
                  <th scope="row" className="px-5 py-3.5 font-medium" style={{ color: INK }}>
                    {row.label}
                  </th>
                  {row.values.map((cell, i) => (
                    <td key={`${row.label}-${i}`} className="px-5 py-3.5" style={{ color: "rgb(7 42 51 / 0.75)" }}>
                      {cell}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

function GetSection() {
  return (
    <section id="get" aria-labelledby="get-title" className="bg-white py-24 sm:py-36">
      <div className={CONTAINER}>
        <Reveal className="max-w-3xl">
          <Eyebrow n="13" label="How you get it" />
          <Heading id="get-title" lead="Hosted by Webxela," accent="or run it yourself." className="mt-6" />
          <Lede>
            No public price list. The software is MIT licensed and has no licence key. For this hosted
            instance, book a working session.
          </Lede>
        </Reveal>
        <div className="mt-14 grid gap-4 lg:grid-cols-2">
          <Reveal className="flex flex-col justify-between rounded-[28px] p-8 text-white sm:p-10" style={{ background: PETROL }}>
            <div>
              <p className="font-mono text-[13px] text-white/55">Hosted</p>
              <h3 className="mt-3 text-[26px] tracking-[-0.03em]">Webxela runs this instance</h3>
              <p className="mt-3 max-w-md text-[16px] leading-relaxed text-white/70">
                In a working session we go through a booking on your domain and look at how Meetora would
                sit with your calendars.
              </p>
            </div>
            <Link
              href={BOOK_HREF}
              className="mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full px-6 text-[15px]"
              style={{ background: CORAL, color: INK }}>
              Book a working session <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </Reveal>
          <Reveal delay={0.08} className="flex flex-col justify-between rounded-[28px] border bg-white p-8 sm:p-10" style={{ borderColor: PETROL_TINT }}>
            <div>
              <p className="font-mono text-[13px]" style={{ color: "rgb(7 42 51 / 0.55)" }}>
                Self-host
              </p>
              <h3 className="mt-3 text-[26px] tracking-[-0.03em]" style={{ color: INK }}>
                MIT license, your server
              </h3>
              <p className="mt-3 max-w-md text-[16px] leading-relaxed" style={{ color: "rgb(7 42 51 / 0.7)" }}>
                No licence key. Bookings sit in the Postgres you run. You generate the session and
                encryption secrets.
              </p>
            </div>
            <Link
              href="/signup"
              className="mt-8 inline-flex min-h-12 w-fit items-center gap-2 rounded-full border px-6 text-[15px]"
              style={{ borderColor: PETROL, color: PETROL }}>
              Create an account <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
        <p className="mt-6 text-[14px]" style={{ color: "rgb(7 42 51 / 0.55)" }}>
          Full detail on{" "}
          <Link href="/get" className="underline underline-offset-2">
            /get
          </Link>
          . Or email{" "}
          <a href="mailto:info@webxela.com" className="underline underline-offset-2">
            info@webxela.com
          </a>
          .
        </p>
      </div>
    </section>
  );
}

function FaqSection() {
  return (
    <section aria-labelledby="faq-title" className="bg-white py-24 sm:py-36">
      <div className={`${CONTAINER} grid gap-12 lg:grid-cols-[0.8fr_1.4fr] lg:gap-20`}>
        <Reveal>
          <Eyebrow n="14" label="Questions" />
          <Heading id="faq-title" lead="Before you" accent="set it up." className="mt-6" />
          <a
            href="mailto:info@webxela.com"
            className="mt-8 inline-flex min-h-11 items-center gap-2 text-[16px] hover:underline"
            style={{ color: PETROL }}>
            Ask us something else <ArrowRight aria-hidden className="h-4 w-4" />
          </a>
        </Reveal>
        <Reveal delay={0.1}>
          <MeetoraFaq items={COPY.faqs} />
        </Reveal>
      </div>
    </section>
  );
}

function CtaBand() {
  return (
    <section
      aria-labelledby="meetora-cta"
      className="relative overflow-hidden py-24 text-white sm:py-36"
      style={{ background: PETROL }}>
      <div className={`${CONTAINER} relative`}>
        <Reveal className="flex flex-col gap-10 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <img
              src="/meetora-logo-on-dark.svg"
              alt=""
              width={146}
              height={36}
              className="h-8 w-auto"
              aria-hidden
            />
            <h2
              id="meetora-cta"
              className="font-cal mt-10 text-[clamp(2.2rem,min(5vw,9vh),4rem)] font-normal leading-[1.03] tracking-[-0.04em]">
              Book a test meeting end to end <span style={{ color: CORAL }}>before you decide.</span>
            </h2>
            <p className="mt-6 max-w-xl text-[17px] leading-relaxed text-white/70">
              In a working session we go through a booking on your domain and look at how Meetora would sit
              with your calendars.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href={BOOK_HREF}
              className="inline-flex min-h-12 items-center gap-2 rounded-full px-6 text-[15px] transition-opacity hover:opacity-90"
              style={{ background: CORAL, color: INK }}>
              Book a working session <ArrowRight aria-hidden className="h-4 w-4" />
            </Link>
            <a
              href="mailto:info@webxela.com"
              className="inline-flex min-h-12 items-center gap-2 rounded-full border border-white/40 px-6 text-[15px] text-white transition-colors hover:bg-white/10">
              Talk to us <ArrowUpRight aria-hidden className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
        <footer className="mt-16 flex flex-wrap gap-x-5 gap-y-2 border-t border-white/10 pt-6 text-[13.5px] text-white/70">
          <a href="https://www.webxela.com" className="inline-flex min-h-8 items-center hover:text-white">
            webxela.com
          </a>
          <a href="mailto:info@webxela.com" className="inline-flex min-h-8 items-center hover:text-white">
            info@webxela.com
          </a>
          <Link href="/compare" className="inline-flex min-h-8 items-center hover:text-white">
            Compare
          </Link>
          <Link href="/get" className="inline-flex min-h-8 items-center hover:text-white">
            Get Meetora
          </Link>
          <Link href="/privacy" className="inline-flex min-h-8 items-center hover:text-white">
            Privacy
          </Link>
          <Link href="/signup" className="inline-flex min-h-8 items-center hover:text-white">
            Get started
          </Link>
          <Link href="/auth/login" className="inline-flex min-h-8 items-center hover:text-white">
            Sign in
          </Link>
        </footer>
      </div>
    </section>
  );
}
