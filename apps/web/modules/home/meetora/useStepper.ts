import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";

/** Steps through 0..steps while on screen, then pauses a beat and loops. Reduced motion holds the final step. */
export function useStepper(steps: number, ms: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { margin: "-10% 0px" });
  const reduce = useReducedMotion();
  const [step, setStep] = useState(0);
  useEffect(() => {
    if (reduce || !inView) return;
    const t = setInterval(() => setStep((s) => (s + 1) % (steps + 3)), ms);
    return () => clearInterval(t);
  }, [inView, reduce, steps, ms]);
  return { ref, step: reduce ? steps : Math.min(step, steps), reduce };
}
