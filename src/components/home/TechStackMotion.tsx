"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore, type ReactNode } from "react";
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

/** Seconds a packet takes per hop. The CSS cycle (--cycle) is four hops long. */
const STEP = 1.5;
/** Space between a wire's end and the box it points at. */
const GAP = 7;

type Box = { left: number; top: number; right: number; bottom: number };
type Side = "center" | "before" | "after";
type Wire = { id: string; d: string; flow: "data" | "deliver"; delay: number; dashed?: boolean };
type Geometry = { width: number; height: number; wires: Wire[]; label?: { x: number; y: number } };

/** The fixed coordinate of a straight wire: through `via`, beside it, or mid-way between the boxes. */
function crossing(lo: number, hi: number, via: [number, number] | undefined, side: Side) {
  let value = (lo + hi) / 2;
  if (via) value = side === "before" ? via[0] - 12 : side === "after" ? via[1] + 12 : (via[0] + via[1]) / 2;
  return Math.min(hi - 10, Math.max(lo + 10, value));
}

/**
 * A straight wire from box `a` to box `b`, horizontal when they sit side by
 * side, vertical when stacked. `shift` nudges it sideways off its usual line.
 */
function straight(a: Box, b: Box, via?: Box, side: Side = "center", shift = 0): string | null {
  if (b.left >= a.right - 1 || a.left >= b.right - 1) {
    const lo = Math.max(a.top, b.top);
    const hi = Math.min(a.bottom, b.bottom);
    if (hi - lo < 20) return null;
    const y = crossing(lo, hi, via && [via.top + shift, via.bottom + shift], side);
    const right = b.left >= a.right - 1;
    return `M ${right ? a.right + GAP : a.left - GAP} ${y} L ${right ? b.left - GAP : b.right + GAP} ${y}`;
  }
  const lo = Math.max(a.left, b.left);
  const hi = Math.min(a.right, b.right);
  if (hi - lo < 20) return null;
  const x = crossing(lo, hi, via && [via.left + shift, via.right + shift], side);
  const down = b.top >= a.bottom - 1;
  return `M ${x} ${down ? a.bottom + GAP : a.top - GAP} L ${x} ${down ? b.top - GAP : b.bottom + GAP}`;
}

function measure(stage: HTMLElement): Geometry {
  const origin = stage.getBoundingClientRect();
  const boxes = new Map<string, Box>();
  stage.querySelectorAll<HTMLElement>("[data-node]").forEach((element) => {
    const rect = element.getBoundingClientRect();
    boxes.set(element.dataset.node!, {
      left: rect.left - origin.left,
      top: rect.top - origin.top,
      right: rect.right - origin.left,
      bottom: rect.bottom - origin.top,
    });
  });

  const wires: Wire[] = [];
  const add = (id: string, d: string | null, flow: Wire["flow"], hop: number) => {
    if (d) wires.push({ id, d, flow, delay: hop * STEP });
  };
  const node = (name: string) => boxes.get(name);
  const frontend = node("frontend");
  const backend = node("backend");
  const database = node("database");

  // A request travels to the database and back. On narrow screens the two API
  // pills can stack, which would put both wires on one line: split them apart.
  const request = node("request");
  const response = node("response");
  const stacked = request && response && Math.abs(request.left + request.right - response.left - response.right) < 40;
  const split = stacked && frontend && backend && backend.top >= frontend.bottom ? 18 : 0;
  if (frontend && backend) add("request", straight(frontend, backend, request, "center", -split), "data", 0);
  if (backend && database) {
    add("query", straight(backend, database, node("dataLayer"), "before"), "data", 1);
    add("result", straight(database, backend, node("dataLayer"), "after"), "data", 2);
  }
  if (frontend && backend) add("response", straight(backend, frontend, response, "center", split), "data", 3);

  // Code moves from the editor through version control to hosting.
  const pipeline: Box[] = [];
  for (let index = 0; node(`pipe-${index}`); index++) pipeline.push(node(`pipe-${index}`)!);
  const workspace = node("workspace");
  const chain = workspace ? [workspace, ...pipeline] : pipeline;
  for (let index = 1; index < chain.length; index++) {
    add(`hop-${index}`, straight(chain[index - 1], chain[index]), "deliver", index - 1);
  }

  // The deploy curve only reads well when the layers sit side by side.
  let label: Geometry["label"];
  const host = pipeline.at(-1);
  if (host && backend && database && database.left >= backend.right && host.top > backend.bottom + 40) {
    const x1 = (host.left + host.right) / 2;
    const y1 = host.top - GAP;
    const x2 = (backend.left + backend.right) / 2;
    const y2 = backend.bottom + GAP;
    const bend = (y1 - y2) * 0.6;
    wires.push({
      id: "deploy",
      d: `M ${x1} ${y1} C ${x1} ${y1 - bend}, ${x2} ${y2 + bend}, ${x2} ${y2}`,
      flow: "deliver",
      delay: (chain.length - 1) * STEP,
      dashed: true,
    });
    label = { x: (x1 + x2) / 2, y: (y1 + y2) / 2 };
  }

  return { width: origin.width, height: origin.height, wires, label };
}

/**
 * Draws the wires between the tech layers and, while the diagram is on screen
 * and the visitor hasn't asked for reduced motion, sends packets along them.
 */
export default function TechStackMotion({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  const [geometry, setGeometry] = useState<Geometry | null>(null);
  const reducedMotion = useSyncExternalStore(subscribeToMotion, getReducedMotion, () => true);
  const marker = `arrow-${useId().replace(/[^\w-]/g, "")}`;

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    const observer = new IntersectionObserver(
      ([entry]) => setInView((entry?.intersectionRatio ?? 0) >= 0.15),
      { threshold: 0.15 },
    );
    observer.observe(stage);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const stage = ref.current;
    if (!stage) return;
    let frame = 0;
    const update = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => setGeometry(measure(stage)));
    };
    const observer = new ResizeObserver(update);
    observer.observe(stage);
    stage.querySelectorAll("[data-node]").forEach((element) => observer.observe(element));
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
    };
  }, []);

  // Data wires run beneath the diagram so they pass behind the pills on them;
  // delivery wires sit inside the workflow panel, so they're drawn above it.
  const layer = (flow: Wire["flow"]) => {
    if (!geometry) return null;
    const wires = geometry.wires.filter((wire) => wire.flow === flow);
    const id = `${marker}-${flow}`;
    const className = flow === "deliver" ? styles.above : "";
    return (
      <>
        <svg className={`${styles.wires} ${className}`} width={geometry.width} height={geometry.height} aria-hidden="true">
          <defs>
            <marker id={id} viewBox="0 0 10 10" refX="8" refY="5" markerWidth="10" markerHeight="10" markerUnits="userSpaceOnUse" orient="auto">
              <path d="M 1.5 1.5 L 8 5 L 1.5 8.5" className={styles.arrowHead} />
            </marker>
          </defs>
          {wires.map((wire) => (
            <path key={wire.id} d={wire.d} className={wire.dashed ? styles.deployWire : styles.wire} markerEnd={`url(#${id})`} />
          ))}
        </svg>
        {wires.map((wire) => (
          <span
            key={wire.id}
            aria-hidden="true"
            className={`${styles.packet} ${className}`}
            data-flow={flow}
            style={{ offsetPath: `path("${wire.d}")`, animationDelay: `${wire.delay}s` }}
          />
        ))}
      </>
    );
  };

  return (
    <div ref={ref} className={styles.stage} data-animating={inView && !reducedMotion}>
      {layer("data")}
      {children}
      {layer("deliver")}
      {geometry?.label && (
        <span aria-hidden="true" className={styles.deployLabel} style={{ left: geometry.label.x, top: geometry.label.y }}>
          Deploy &amp; host
        </span>
      )}
    </div>
  );
}
