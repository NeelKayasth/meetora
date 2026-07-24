"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useState } from "react";
import type { FaqItem } from "./copy";
import { EASE } from "./primitives";
import { INK, PETROL, PETROL_TINT_STRONG } from "./theme";

export function MeetoraFaq({ items }: { items: FaqItem[] }) {
  const reduce = useReducedMotion();
  const [open, setOpen] = useState<number | null>(0);

  return (
    <ul className="divide-y border-y" style={{ borderColor: PETROL_TINT_STRONG }}>
      {items.map((f, i) => {
        const on = open === i;
        return (
          <li key={f.q} style={{ borderColor: PETROL_TINT_STRONG }}>
            <h3>
              <button
                type="button"
                id={`meetora-faq-q-${i}`}
                aria-expanded={on}
                aria-controls={`meetora-faq-a-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="flex min-h-16 w-full items-center justify-between gap-6 py-5 text-left text-[19px] tracking-[-0.015em] transition-colors hover:opacity-80 focus-visible:outline-2 focus-visible:outline-offset-2 sm:text-[22px]"
                style={{ color: INK, outlineColor: PETROL }}>
                {f.q}
                <ChevronDown
                  aria-hidden
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${on ? "rotate-180" : ""}`}
                  style={{ color: PETROL }}
                />
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {on && (
                <motion.div
                  id={`meetora-faq-a-${i}`}
                  role="region"
                  aria-labelledby={`meetora-faq-q-${i}`}
                  initial={reduce ? false : { height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={reduce ? { opacity: 0, transition: { duration: 0 } } : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: EASE }}
                  className="overflow-hidden">
                  <p
                    className="max-w-3xl pb-6 text-[16px] leading-relaxed sm:text-[17px]"
                    style={{ color: "rgb(7 42 51 / 0.75)" }}>
                    {f.a}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </li>
        );
      })}
    </ul>
  );
}
