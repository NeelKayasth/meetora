"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { Bell, Check, Copy, Globe, Mail, Repeat, UserRound } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { type BrandId, BrandMark } from "./BrandMark";
import { EASE } from "./primitives";
import { BG, CORAL, CORAL_ON_WHITE, INK, PETROL, PETROL_TINT, PETROL_TINT_STRONG } from "./theme";
import { useStepper } from "./useStepper";

const APP_ICON = "/meetora-app-icon.svg";

/** Cycles 0..count-1 while on screen. Reduced motion holds `still`. */
function useLoop(count: number, ms: number, still: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return;
    const t = setInterval(() => setI((p) => (p + 1) % count), ms);
    return () => clearInterval(t);
  }, [reduce, inView, count, ms]);
  return { ref, i: reduce ? still : i, reduce };
}

const card = "rounded-[20px] bg-white shadow-[0_24px_50px_-34px_rgb(7_42_51/0.55)]";

/* ------------------------------------------------------------------ */
/* 1. Share one link                                                    */
/* ------------------------------------------------------------------ */

export function ShareLinkVisual() {
  const { ref, step, reduce } = useStepper(3, 1400);
  const fade = reduce ? { duration: 0 } : { duration: 0.45, ease: EASE };
  return (
    <div
      ref={ref}
      aria-hidden
      className="relative mx-auto flex w-full max-w-[460px] flex-col gap-4 rounded-[28px] p-5 sm:p-8"
      style={{ background: BG }}>
      <div className={`${card} flex items-center gap-3 px-4 py-3`}>
        <span className="min-w-0 flex-1 truncate font-mono text-[13px]" style={{ color: PETROL }}>
          meetora.webxela.com/you/intro-call
        </span>
        <span
          className="flex h-8 shrink-0 items-center gap-1.5 rounded-full px-3 text-[12.5px] transition-colors duration-300"
          style={step >= 1 ? { background: CORAL, color: INK } : { background: PETROL_TINT, color: PETROL }}>
          {step >= 1 ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
          {step >= 1 ? "Copied" : "Copy"}
        </span>
      </div>

      <div className="flex min-h-[176px] flex-col gap-3">
        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              key="out"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={fade}
              className="ml-auto max-w-[88%] rounded-[18px] rounded-br-md px-4 py-3 text-[14px] leading-relaxed text-white"
              style={{ background: PETROL }}>
              Pick any time that suits you:
              <span className="mt-1 block truncate font-mono text-[12px] text-white/75">
                meetora.webxela.com/you/intro-call
              </span>
            </motion.div>
          )}
          {step >= 3 && (
            <motion.div
              key="back"
              initial={reduce ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={fade}
              className="flex max-w-[88%] items-center gap-2 rounded-[18px] rounded-bl-md bg-white px-4 py-3 text-[14px]"
              style={{ color: INK }}>
              <Check className="h-4 w-4 shrink-0" style={{ color: CORAL_ON_WHITE }} />
              Booked Wednesday at 11:30
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 2. Only free times show up                                           */
/* ------------------------------------------------------------------ */

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri"];
const HOURS = ["9", "10", "11", "12", "1", "2", "3", "4"];
type Block = { d: number; s: number; e: number };
const GOOGLE_BUSY: Block[] = [
  { d: 0, s: 0, e: 2 },
  { d: 2, s: 1, e: 2 },
  { d: 3, s: 4, e: 6 },
  { d: 4, s: 2, e: 4 },
];
const OUTLOOK_BUSY: Block[] = [
  { d: 1, s: 3, e: 5 },
  { d: 2, s: 5, e: 7 },
  { d: 3, s: 0, e: 1 },
];
const FREE: Block[] = [
  { d: 0, s: 3, e: 4 },
  { d: 0, s: 5, e: 6 },
  { d: 1, s: 1, e: 2 },
  { d: 2, s: 3, e: 4 },
  { d: 3, s: 2, e: 3 },
  { d: 4, s: 5, e: 6 },
  { d: 4, s: 6, e: 7 },
];

export function FreeTimesVisual() {
  const { ref, step, reduce } = useStepper(3, 1300);
  const pos = (b: Block) => ({
    left: `${(b.d / 5) * 100}%`,
    width: `${100 / 5}%`,
    top: `${(b.s / 8) * 100}%`,
    height: `${((b.e - b.s) / 8) * 100}%`,
  });
  const t = (delay: number) => (reduce ? { duration: 0 } : { duration: 0.45, ease: EASE, delay });

  return (
    <div ref={ref} aria-hidden className={`${card} mx-auto w-full max-w-[960px] p-4 sm:p-7`}>
      <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-[12.5px] text-black/60">
        <span className="flex items-center gap-2">
          <BrandMark id="googleCalendar" size={14} /> Busy in Google Calendar
        </span>
        <span className="flex items-center gap-2">
          <BrandMark id="microsoft" size={14} /> Busy in Outlook
        </span>
        <span className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-[4px] border-2" style={{ borderColor: CORAL_ON_WHITE }} /> Offered
          to invitees
        </span>
      </div>

      <div className="mt-5 grid grid-cols-[28px_1fr] gap-2 sm:grid-cols-[40px_1fr]">
        <div />
        <div className="grid grid-cols-5 text-center text-[12px] text-black/45">
          {DAYS.map((d) => (
            <span key={d}>{d}</span>
          ))}
        </div>
        <div className="grid grid-rows-8 text-right text-[11px] text-black/40">
          {HOURS.map((h) => (
            <span key={h} className="-translate-y-1.5 pr-1">
              {h}
            </span>
          ))}
        </div>
        <div
          className="relative h-[280px] overflow-hidden rounded-xl sm:h-[320px]"
          style={{
            background: BG,
            backgroundImage: `linear-gradient(${PETROL_TINT} 1px, transparent 1px), linear-gradient(90deg, ${PETROL_TINT} 1px, transparent 1px)`,
            backgroundSize: "20% 12.5%",
          }}>
          {GOOGLE_BUSY.map((b, i) => (
            <motion.div
              key={`g${i}`}
              className="absolute p-[3px]"
              style={pos(b)}
              initial={false}
              animate={{ opacity: step >= 1 ? 1 : 0, y: step >= 1 ? 0 : -6 }}
              transition={t(i * 0.06)}>
              <div
                className="flex h-full items-start rounded-md px-1.5 py-1 text-[10.5px]"
                style={{ background: PETROL_TINT_STRONG, color: PETROL }}>
                <BrandMark id="googleCalendar" size={11} />
              </div>
            </motion.div>
          ))}
          {OUTLOOK_BUSY.map((b, i) => (
            <motion.div
              key={`o${i}`}
              className="absolute p-[3px]"
              style={pos(b)}
              initial={false}
              animate={{ opacity: step >= 2 ? 1 : 0, y: step >= 2 ? 0 : -6 }}
              transition={t(i * 0.06)}>
              <div
                className="flex h-full items-start rounded-md px-1.5 py-1"
                style={{ background: "#D9E2E4", color: PETROL }}>
                <BrandMark id="microsoft" size={11} />
              </div>
            </motion.div>
          ))}
          {FREE.map((b, i) => (
            <motion.div
              key={`f${i}`}
              className="absolute p-[3px]"
              style={pos(b)}
              initial={false}
              animate={{ opacity: step >= 3 ? 1 : 0, scale: step >= 3 ? 1 : 0.9 }}
              transition={t(i * 0.05)}>
              <div
                className="flex h-full items-center justify-center rounded-md border-2 bg-white text-[11px] font-medium sm:text-[12px]"
                style={{ borderColor: CORAL_ON_WHITE, color: CORAL_ON_WHITE }}>
                Free
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 3. Times in the invitee's timezone                                   */
/* ------------------------------------------------------------------ */

const ZONES = [
  { name: "India Standard Time", city: "Bengaluru", times: ["10:00", "11:30", "14:00", "16:30"] },
  { name: "Greenwich Mean Time", city: "London", times: ["04:30", "06:00", "08:30", "11:00"] },
];

export function TimezoneVisual() {
  const { ref, i, reduce } = useLoop(2, 2600, 1);
  const zone = ZONES[i];
  return (
    <div
      ref={ref}
      aria-hidden
      className={`${card} mx-auto w-full max-w-[420px] p-5 sm:p-7`}
      style={{ color: INK }}>
      <p className="text-[15px] font-medium">Wed 9 Dec</p>
      <div
        className="mt-3 flex items-center gap-2 rounded-full border px-3 py-2 text-[13px]"
        style={{ borderColor: PETROL_TINT }}>
        <Globe className="h-4 w-4 shrink-0" style={{ color: PETROL }} />
        <span className="relative h-5 min-w-0 flex-1 overflow-hidden">
          <AnimatePresence mode="popLayout" initial={false}>
            <motion.span
              key={zone.name}
              className="absolute inset-0 truncate"
              initial={reduce ? false : { y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -18, opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}>
              {zone.name}, {zone.city}
            </motion.span>
          </AnimatePresence>
        </span>
      </div>
      <ul className="mt-4 grid grid-cols-2 gap-2">
        {zone.times.map((tm, k) => (
          <li
            key={k}
            className="relative flex h-11 items-center justify-center overflow-hidden rounded-xl border text-[15px]"
            style={{ borderColor: PETROL_TINT, color: PETROL }}>
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={tm}
                initial={reduce ? false : { y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: -16, opacity: 0 }}
                transition={{ duration: reduce ? 0 : 0.35, ease: EASE, delay: reduce ? 0 : k * 0.05 }}>
                {tm}
              </motion.span>
            </AnimatePresence>
          </li>
        ))}
      </ul>
      <p className="mt-4 text-[12.5px] text-black/50">
        Same four slots, shown in the time where the invitee is.
      </p>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 4. Lands in both calendars (sync lines on petrol)                    */
/* ------------------------------------------------------------------ */

function Line({
  vertical = false,
  delay = 0,
  className = "",
}: {
  vertical?: boolean;
  delay?: number;
  className?: string;
}) {
  const reduce = useReducedMotion();
  return (
    <div
      className={`relative ${vertical ? "h-10 w-px" : "h-px w-full"} ${className}`}
      style={{ background: "rgb(255 255 255 / 0.15)" }}>
      <motion.div
        className={`absolute inset-0 ${vertical ? "origin-top" : "origin-left"}`}
        style={{ background: CORAL }}
        initial={reduce ? false : vertical ? { scaleY: 0 } : { scaleX: 0 }}
        whileInView={vertical ? { scaleY: 1 } : { scaleX: 1 }}
        viewport={{ once: true, margin: "-10% 0px" }}
        transition={{ duration: reduce ? 0 : 0.7, ease: EASE, delay: reduce ? 0 : delay }}
      />
    </div>
  );
}

function CalendarCard({ id, who, delay }: { id: BrandId; who: string; delay: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className="flex items-center gap-4 rounded-[20px] bg-white p-4 sm:p-5"
      style={{ color: INK }}
      initial={reduce ? false : { opacity: 0, x: 16 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, margin: "-10% 0px" }}
      transition={{ duration: reduce ? 0 : 0.6, ease: EASE, delay: reduce ? 0 : delay }}>
      <span
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl"
        style={{ background: PETROL_TINT }}>
        <BrandMark id={id} size={22} />
      </span>
      <div className="min-w-0 flex-1">
        <p className="text-[12.5px] text-black/50">{who}</p>
        <div
          className="mt-1 flex items-center gap-2 rounded-lg border-l-[3px] px-2.5 py-1.5 text-[13px]"
          style={{ background: PETROL, borderColor: CORAL, color: "#fff" }}>
          <span className="truncate">Intro call, Wed 11:30</span>
          <BrandMark id="googleMeet" size={13} className="ml-auto shrink-0 rounded-sm bg-white p-px" />
        </div>
      </div>
    </motion.div>
  );
}

export function SyncVisual() {
  return (
    <div
      aria-hidden
      className="mx-auto grid w-full max-w-[1040px] items-center lg:grid-cols-[1fr_120px_auto_120px_1.2fr]">
      <div className="rounded-[20px] border border-white/15 p-4 sm:p-5">
        <p className="text-[12.5px] text-white/55">Invitee picks</p>
        <p className="mt-1 text-[18px] text-white">Wed 9 Dec, 11:30</p>
      </div>
      <Line className="hidden lg:block" />
      <Line vertical className="mx-auto lg:hidden" />
      <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-[28px] bg-white/10 p-3">
        <Image src={APP_ICON} alt="" width={72} height={72} unoptimized className="h-[72px] w-[72px]" />
      </div>
      <Line className="hidden lg:block" delay={0.5} />
      <Line vertical className="mx-auto lg:hidden" delay={0.5} />
      <div className="flex flex-col gap-3">
        <CalendarCard id="googleCalendar" who="Your Google Calendar" delay={0.9} />
        <CalendarCard id="microsoft" who="Invitee's Outlook" delay={1.1} />
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 5. Confirmation email                                                */
/* ------------------------------------------------------------------ */

export function EmailVisual() {
  const reduce = useReducedMotion();
  const enter = (delay: number) => ({
    initial: reduce ? false : { opacity: 0, y: 18 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: "-10% 0px" },
    transition: { duration: reduce ? 0 : 0.6, ease: EASE, delay: reduce ? 0 : delay },
  });
  return (
    <div aria-hidden className="relative mx-auto w-full max-w-[460px] pt-8" style={{ color: INK }}>
      <motion.div
        {...enter(0.5)}
        className={`${card} absolute right-0 top-0 z-10 flex items-center gap-3 px-4 py-3 sm:-right-6`}>
        <span className="flex h-8 w-8 items-center justify-center rounded-full" style={{ background: CORAL }}>
          <Bell className="h-4 w-4" style={{ color: INK }} />
        </span>
        <div className="text-[12.5px] leading-tight">
          <p className="font-medium">New booking</p>
          <p className="text-black/55">Intro call, Wed 11:30</p>
        </div>
      </motion.div>
      <motion.div {...enter(0)} className={`${card} overflow-hidden`}>
        <div className="flex items-center gap-3 border-b px-5 py-4" style={{ borderColor: PETROL_TINT }}>
          <Mail className="h-5 w-5 shrink-0" style={{ color: PETROL }} />
          <p className="min-w-0 truncate text-[14px] font-medium">Confirmed: Intro call on Wed 9 Dec</p>
        </div>
        <dl className="grid grid-cols-[64px_1fr] gap-x-3 gap-y-3 px-5 py-5 text-[13.5px]">
          <dt className="text-black/45">What</dt>
          <dd>Intro call, 30 min</dd>
          <dt className="text-black/45">When</dt>
          <dd>Wed 9 Dec, 11:30 to 12:00</dd>
          <dt className="text-black/45">Where</dt>
          <dd className="flex min-w-0 items-center gap-2">
            <BrandMark id="googleMeet" size={14} className="shrink-0" />
            <span className="truncate">Google Meet</span>
          </dd>
        </dl>
        <div className="flex gap-2 px-5 pb-5">
          <span
            className="flex h-10 flex-1 items-center justify-center rounded-full text-[13px] text-white"
            style={{ background: PETROL }}>
            Reschedule
          </span>
          <span
            className="flex h-10 flex-1 items-center justify-center rounded-full border text-[13px]"
            style={{ borderColor: PETROL_TINT_STRONG, color: PETROL }}>
            Cancel
          </span>
        </div>
      </motion.div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 6. Rules per event: one small visual per tile                        */
/* ------------------------------------------------------------------ */

export function BufferTile() {
  const { ref, step } = useStepper(1, 1600);
  return (
    <div ref={ref} aria-hidden className="flex h-16 items-center">
      <div className="relative flex h-10 w-full overflow-hidden rounded-lg" style={{ background: BG }}>
        <div
          className="h-full transition-[width] duration-700"
          style={{
            width: step ? "18%" : "0%",
            backgroundImage: `repeating-linear-gradient(45deg, ${PETROL_TINT_STRONG} 0 6px, transparent 6px 12px)`,
          }}
        />
        <div
          className="flex h-full w-[40%] items-center justify-center rounded-md text-[12px] text-white"
          style={{ background: PETROL }}>
          30 min
        </div>
        <div
          className="h-full transition-[width] duration-700"
          style={{
            width: step ? "18%" : "0%",
            backgroundImage: `repeating-linear-gradient(45deg, ${PETROL_TINT_STRONG} 0 6px, transparent 6px 12px)`,
          }}
        />
      </div>
    </div>
  );
}

export function NoticeTile() {
  const slots = ["09:00", "10:00", "13:00", "15:00"];
  const { ref, step } = useStepper(1, 1600);
  return (
    <div ref={ref} aria-hidden className="grid h-16 grid-cols-4 items-center gap-1.5">
      {slots.map((s, i) => {
        const closed = step >= 1 && i < 2;
        return (
          <span
            key={s}
            className="flex h-9 items-center justify-center rounded-lg border text-[12px] transition-all duration-500"
            style={
              closed
                ? {
                    borderColor: "transparent",
                    background: BG,
                    color: "rgb(0 0 0 / 0.3)",
                    textDecoration: "line-through",
                  }
                : { borderColor: PETROL_TINT, color: PETROL }
            }>
            {s}
          </span>
        );
      })}
    </div>
  );
}

export function LimitTile() {
  const { ref, step } = useStepper(3, 700);
  return (
    <div ref={ref} aria-hidden className="flex h-16 items-center gap-2">
      {[0, 1, 2].map((i) => (
        <span
          key={i}
          className="h-7 w-7 rounded-full border-2 transition-colors duration-300"
          style={{ borderColor: PETROL, background: step > i ? PETROL : "transparent" }}
        />
      ))}
      <span className="ml-2 text-[13px] text-black/55">{Math.min(step, 3)} of 3 today</span>
    </div>
  );
}

export function ConfirmTile() {
  const { ref, i } = useLoop(2, 1800, 1);
  return (
    <div ref={ref} aria-hidden className="flex h-16 items-center">
      <span
        className="inline-flex h-9 items-center gap-2 rounded-full px-4 text-[13px] transition-colors duration-500"
        style={i ? { background: CORAL, color: INK } : { background: BG, color: PETROL }}>
        {i ? (
          <Check className="h-4 w-4" />
        ) : (
          <span className="h-2 w-2 rounded-full" style={{ background: PETROL }} />
        )}
        {i ? "Accepted" : "Waiting for you"}
      </span>
    </div>
  );
}

export function RecurringTile() {
  const { ref, step } = useStepper(4, 500);
  return (
    <div ref={ref} aria-hidden className="flex h-16 items-center gap-2">
      <Repeat className="h-4 w-4 shrink-0" style={{ color: PETROL }} />
      {["Wed", "Wed", "Wed", "Wed"].map((d, i) => (
        <span
          key={i}
          className="flex h-9 w-11 items-center justify-center rounded-lg text-[12px] transition-colors duration-300"
          style={
            step > i ? { background: PETROL, color: "#fff" } : { background: BG, color: "rgb(0 0 0 / 0.35)" }
          }>
          {d}
        </span>
      ))}
    </div>
  );
}

export function SeatsTile() {
  const { ref, step } = useStepper(3, 600);
  return (
    <div ref={ref} aria-hidden className="flex h-16 items-center gap-1.5">
      {[0, 1, 2, 3, 4].map((i) => (
        <span
          key={i}
          className="flex h-9 w-9 items-center justify-center rounded-full transition-colors duration-300"
          style={
            step > i ? { background: PETROL, color: "#fff" } : { background: BG, color: PETROL_TINT_STRONG }
          }>
          <UserRound className="h-4 w-4" />
        </span>
      ))}
      <span className="ml-2 text-[13px] text-black/55">{Math.min(step, 3)} of 5</span>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 7. Embed on your own site                                            */
/* ------------------------------------------------------------------ */

export function EmbedVisual() {
  const { ref, step, reduce } = useStepper(2, 1500);
  return (
    <div
      ref={ref}
      aria-hidden
      className={`${card} relative mx-auto w-full max-w-[560px] overflow-hidden`}
      style={{ color: INK }}>
      <div className="flex items-center gap-2 border-b px-4 py-3" style={{ borderColor: PETROL_TINT }}>
        <span className="flex gap-1.5">
          <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
          <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
        </span>
        <span
          className="ml-2 rounded-full px-3 py-1 font-mono text-[11.5px] text-black/55"
          style={{ background: BG }}>
          yourcompany.com
        </span>
      </div>
      <div className="relative h-[300px] p-6 sm:h-[320px] sm:p-8">
        <div className="h-3 w-24 rounded-full bg-black/10" />
        <div className="mt-5 h-6 w-3/4 rounded-lg bg-black/[0.07]" />
        <div className="mt-2 h-6 w-1/2 rounded-lg bg-black/[0.07]" />
        <div className="mt-4 h-3 w-2/3 rounded-full bg-black/[0.05]" />
        <span
          className="mt-6 inline-flex h-10 items-center rounded-full px-5 text-[13px] text-white transition-transform duration-300"
          style={{ background: PETROL, transform: step === 1 ? "scale(0.95)" : "scale(1)" }}>
          Book a call
        </span>

        <AnimatePresence>
          {step >= 2 && (
            <motion.div
              key="modal"
              className="absolute inset-0 flex items-center justify-center p-4"
              style={{ background: "rgb(7 42 51 / 0.35)" }}
              initial={reduce ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: reduce ? 0 : 0.3 }}>
              <motion.div
                className="w-full max-w-[280px] rounded-2xl bg-white p-4 shadow-xl"
                initial={reduce ? false : { y: 20, scale: 0.96 }}
                animate={{ y: 0, scale: 1 }}
                transition={{ duration: reduce ? 0 : 0.4, ease: EASE }}>
                <p className="text-[13px] font-medium">Intro call</p>
                <div className="mt-3 grid grid-cols-7 gap-1">
                  {Array.from({ length: 21 }, (_, k) => {
                    const open = k % 7 < 5;
                    return (
                      <span
                        key={k}
                        className="aspect-square rounded-md"
                        style={{ background: k === 9 ? PETROL : open ? PETROL_TINT : BG }}
                      />
                    );
                  })}
                </div>
                <div className="mt-3 grid grid-cols-2 gap-1.5">
                  {["10:00", "11:30"].map((s) => (
                    <span
                      key={s}
                      className="flex h-8 items-center justify-center rounded-lg border text-[12px]"
                      style={{ borderColor: PETROL_TINT, color: PETROL }}>
                      {s}
                    </span>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */
/* 8. Integrations orbit                                                */
/* ------------------------------------------------------------------ */

const INNER: BrandId[] = ["googleCalendar", "microsoft", "apple", "zoho"];
const OUTER: BrandId[] = [
  "googleMeet",
  "zoom",
  "webex",
  "jitsi",
  "stripe",
  "paypal",
  "zapier",
  "make",
  "n8n",
  "hubspot",
];

function Ring({
  ids,
  radius,
  seconds,
  reverse,
}: {
  ids: BrandId[];
  radius: number;
  seconds: number;
  reverse?: boolean;
}) {
  const reduce = useReducedMotion();
  const spin = reduce ? undefined : { rotate: reverse ? -360 : 360 };
  const counter = reduce ? undefined : { rotate: reverse ? 360 : -360 };
  const tr = { duration: seconds, ease: "linear" as const, repeat: Infinity };
  return (
    <motion.div className="absolute inset-0" animate={spin} transition={tr}>
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-dashed"
        style={{ width: `${radius * 2}%`, height: `${radius * 2}%`, borderColor: PETROL_TINT_STRONG }}
      />
      {ids.map((id, k) => {
        const a = (k / ids.length) * Math.PI * 2 - Math.PI / 2;
        return (
          <div
            key={id}
            className="absolute -translate-x-1/2 -translate-y-1/2"
            style={{ left: `${50 + radius * Math.cos(a)}%`, top: `${50 + radius * Math.sin(a)}%` }}>
            <motion.span
              className="flex h-11 w-11 items-center justify-center rounded-2xl bg-white shadow-[0_10px_24px_-14px_rgb(7_42_51/0.5)] sm:h-14 sm:w-14"
              animate={counter}
              transition={tr}>
              <BrandMark id={id} size={24} />
            </motion.span>
          </div>
        );
      })}
    </motion.div>
  );
}

export function IntegrationOrbit() {
  return (
    <div aria-hidden className="relative mx-auto aspect-square w-full max-w-[520px]">
      <Ring ids={INNER} radius={23} seconds={50} />
      <Ring ids={OUTER} radius={44} seconds={80} reverse />
      <div className="absolute left-1/2 top-1/2 flex h-20 w-20 -translate-x-1/2 -translate-y-1/2 items-center justify-center sm:h-24 sm:w-24">
        <Image
          src={APP_ICON}
          alt=""
          width={96}
          height={96}
          unoptimized
          className="h-full w-full drop-shadow-[0_18px_30px_rgb(11_60_73/0.35)]"
        />
      </div>
    </div>
  );
}
