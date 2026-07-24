"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Clock, Globe } from "lucide-react";
import { BrandMark } from "./BrandMark";
import { EASE } from "./primitives";
import { CORAL, CORAL_ON_WHITE, INK, PETROL, PETROL_TINT } from "./theme";
import { useStepper } from "./useStepper";

/** Illustrative month: December 2026 starts on a Tuesday (Monday-first grid). */
const MONTH = "December 2026";
const LEAD_BLANKS = 1;
const DAYS = 31;
const PICKED_DAY = 9;
const SLOTS = ["10:00", "11:30", "14:00", "16:30"];
const PICKED_SLOT = "11:30";
const WEEKDAYS = ["M", "T", "W", "T", "F", "S", "S"];

/**
 * Steps: 0 month only, 1 day picked and slots shown, 2 slot picked, 3 confirm pressed, 4 booked.
 * Reduced motion holds step 4.
 */
const STEPS = 4;

/** Pass decorative when the demo sits inside a link or card that already names the product. */
export function BookingDemo({
  showSync = true,
  decorative = false,
}: {
  showSync?: boolean;
  decorative?: boolean;
}) {
  const { ref, step, reduce } = useStepper(STEPS, 1300);
  const fade = reduce ? { duration: 0 } : { duration: 0.4, ease: EASE };

  return (
    <div
      ref={ref}
      aria-hidden={decorative || undefined}
      className="relative overflow-hidden rounded-[28px] p-4 sm:p-7"
      style={{
        background: PETROL,
        backgroundImage:
          "linear-gradient(rgb(255 255 255 / 0.05) 1px, transparent 1px), linear-gradient(90deg, rgb(255 255 255 / 0.05) 1px, transparent 1px)",
        backgroundSize: "40px 40px",
      }}>
      {!decorative && (
        <p className="sr-only">
          Meetora booking page demo: an invitee opens the intro call page, picks Wednesday 9 December, chooses
          11:30 and confirms. The booking is added to the host&apos;s Google Calendar with a Google Meet link,
          and an invite goes to the invitee&apos;s Outlook calendar.
        </p>
      )}

      <div
        aria-hidden
        className="rounded-[20px] bg-white shadow-[0_24px_50px_-30px_rgb(0_0_0/0.6)]"
        style={{ color: INK }}>
        <div className="flex items-center gap-2 border-b px-4 py-3" style={{ borderColor: PETROL_TINT }}>
          <span className="flex gap-1.5">
            <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
            <span className="h-2.5 w-2.5 rounded-full bg-black/10" />
          </span>
          <span
            className="ml-2 min-w-0 truncate rounded-full px-3 py-1 font-mono text-[11.5px] text-black/55"
            style={{ background: "#F5F8F8" }}>
            meetora.webxela.com/you/intro-call
          </span>
        </div>

        <div className="grid gap-5 p-4 sm:grid-cols-[1.15fr_1fr] sm:gap-6 sm:p-5">
          <div className="min-w-0">
            <p className="text-[17px] font-medium tracking-[-0.01em]">Intro call</p>
            <div className="mt-2 flex flex-wrap gap-2 text-[12px] text-black/60">
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
                style={{ background: PETROL_TINT }}>
                <Clock className="h-3.5 w-3.5" /> 30 min
              </span>
              <span
                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1"
                style={{ background: PETROL_TINT }}>
                <BrandMark id="googleMeet" size={13} /> Google Meet
              </span>
            </div>

            <p className="mt-5 text-[13px] font-medium">{MONTH}</p>
            <div className="mt-2 grid grid-cols-7 gap-1 text-center text-[12px]">
              {WEEKDAYS.map((d, i) => (
                <span key={`${d}-${i}`} className="pb-1 text-[11px] text-black/40">
                  {d}
                </span>
              ))}
              {Array.from({ length: LEAD_BLANKS }, (_, i) => (
                <span key={`b-${i}`} />
              ))}
              {Array.from({ length: DAYS }, (_, i) => {
                const day = i + 1;
                const weekday = (LEAD_BLANKS + i) % 7;
                const open = weekday < 5;
                const picked = step >= 1 && day === PICKED_DAY;
                return (
                  <span
                    key={day}
                    className="relative flex aspect-square items-center justify-center rounded-lg transition-colors duration-300"
                    style={
                      picked
                        ? { background: PETROL, color: "#fff" }
                        : open
                          ? {
                              background: PETROL_TINT,
                              color: PETROL,
                              fontWeight: 500,
                            }
                          : { color: "rgb(0 0 0 / 0.3)" }
                    }>
                    {day}
                  </span>
                );
              })}
            </div>
          </div>

          <div className="relative min-h-[236px] min-w-0">
            <AnimatePresence mode="wait" initial={false}>
              {step === 0 && (
                <motion.div
                  key="empty"
                  initial={reduce ? false : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={fade}
                  className="flex h-full min-h-[236px] items-center justify-center rounded-2xl border border-dashed text-center text-[13px] text-black/45"
                  style={{ borderColor: "rgb(0 0 0 / 0.12)" }}>
                  Pick a day to see free times
                </motion.div>
              )}

              {step >= 1 && step <= 3 && (
                <motion.div
                  key="slots"
                  initial={reduce ? false : { opacity: 0, x: 12 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -12 }}
                  transition={fade}>
                  <p className="text-[13px] font-medium">Wed 9 Dec</p>
                  <p className="mt-0.5 flex items-center gap-1 text-[11.5px] text-black/45">
                    <Globe className="h-3 w-3" /> India Standard Time
                  </p>
                  <ul className="mt-3 space-y-2">
                    {SLOTS.map((s) => {
                      const on = step >= 2 && s === PICKED_SLOT;
                      return (
                        <li key={s} className="flex gap-2">
                          <span
                            className="flex min-h-9 flex-1 items-center justify-center rounded-xl border text-[13px] transition-colors duration-300"
                            style={
                              on
                                ? {
                                    background: INK,
                                    borderColor: INK,
                                    color: "#fff",
                                  }
                                : { borderColor: PETROL_TINT, color: PETROL }
                            }>
                            {s}
                          </span>
                          <AnimatePresence>
                            {on && (
                              <motion.span
                                initial={reduce ? false : { opacity: 0, width: 0 }}
                                animate={{
                                  opacity: 1,
                                  width: "auto",
                                  scale: step === 3 ? 0.94 : 1,
                                }}
                                exit={{ opacity: 0, width: 0 }}
                                transition={fade}
                                className="flex min-h-9 items-center overflow-hidden whitespace-nowrap rounded-xl px-3 text-[13px] font-medium"
                                style={{ background: CORAL, color: INK }}>
                                Confirm
                              </motion.span>
                            )}
                          </AnimatePresence>
                        </li>
                      );
                    })}
                  </ul>
                </motion.div>
              )}

              {step === 4 && (
                <motion.div
                  key="done"
                  initial={reduce ? false : { opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={fade}
                  className="flex h-full flex-col">
                  <span
                    className="flex h-9 w-9 items-center justify-center rounded-full"
                    style={{ background: CORAL }}>
                    <Check className="h-5 w-5" style={{ color: INK }} />
                  </span>
                  <p className="mt-3 text-[15px] font-medium">This meeting is booked</p>
                  <p className="mt-1 text-[12.5px] text-black/55">Wed 9 Dec, 11:30 to 12:00</p>
                  <p
                    className="mt-3 flex items-center gap-2 truncate rounded-xl px-3 py-2 font-mono text-[11.5px]"
                    style={{ background: PETROL_TINT, color: PETROL }}>
                    <BrandMark id="googleMeet" size={14} className="shrink-0" />
                    <span className="truncate">meet.google.com/abc-defg</span>
                  </p>
                  <ul className="mt-3 space-y-2 text-[12.5px]">
                    <li className="flex items-center gap-2">
                      <BrandMark id="googleCalendar" size={16} className="shrink-0" />
                      <span className="min-w-0 flex-1 truncate">Your Google Calendar</span>
                      <Check className="h-4 w-4 shrink-0" style={{ color: CORAL_ON_WHITE }} />
                    </li>
                    <li className="flex items-center gap-2">
                      <BrandMark id="microsoft" size={16} className="shrink-0" />
                      <span className="min-w-0 flex-1 truncate">Invite in their Outlook</span>
                      <Check className="h-4 w-4 shrink-0" style={{ color: CORAL_ON_WHITE }} />
                    </li>
                  </ul>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      {showSync && (
        <div aria-hidden className="mt-4 flex flex-wrap items-center gap-2 sm:mt-5">
          <span className="mr-1 text-[12.5px] text-white/70">Works with</span>
          {(["googleCalendar", "microsoft", "apple", "googleMeet", "zoom"] as const).map((id) => (
            <span key={id} className="flex h-9 w-9 items-center justify-center rounded-xl bg-white">
              <BrandMark id={id} size={18} />
            </span>
          ))}
        </div>
      )}
    </div>
  );
}
