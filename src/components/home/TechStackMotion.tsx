"use client";

import { useEffect, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
import { LuPause, LuPlay } from "react-icons/lu";
import styles from "./TechStack.module.css";

const motionQuery = "(prefers-reduced-motion: reduce)";

function subscribeToMotion(onChange: () => void) {
  const query = window.matchMedia(motionQuery);
  query.addEventListener("change", onChange);
  return () => query.removeEventListener("change", onChange);
}

function getReducedMotion() {
  return window.matchMedia(motionQuery).matches;
}

export default function TechStackMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [motionOverride, setMotionOverride] = useState<boolean | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, getReducedMotion, () => true);
  const playing = motionOverride ?? !reducedMotion;

  useEffect(() => {
    const element = ref.current;
    if (!element) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView((entry?.intersectionRatio ?? 0) >= 0.15),
      { threshold: 0.15 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className={styles.stage} data-animating={inView && playing}>
      {children}
      <button
        type="button"
        className={styles.motionButton}
        onClick={() => setMotionOverride(!playing)}
      >
        {playing ? <LuPause aria-hidden="true" /> : <LuPlay aria-hidden="true" />}
        {playing ? "Pause animation" : "Play animation"}
      </button>
    </div>
  );
}
