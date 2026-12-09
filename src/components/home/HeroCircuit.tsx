import styles from "./Hero.module.css";

/**
 * The data flow drawn over the hero artwork (its view box is 1200 × 900).
 * Each wire is traced from a part of the artwork to the code cube in the middle.
 */
const wires = [
  { id: "client", d: "M 272 328 V 369 Q 271 385 290 397 L 382 448", end: [272, 328] },
  { id: "server", d: "M 935 338 L 932 373 Q 930 386 911 397 L 815 453", end: [935, 338] },
  { id: "code", d: "M 302 731 Q 328 735 356 719 L 492 640", end: [302, 731] },
  { id: "data", d: "M 803 729 L 710 673 Q 699 667 698 645", end: [803, 729] },
] as const;

type Tone = "request" | "logic" | "query" | "data" | "response";

/**
 * One request's round trip, as fractions of the cycle: the browser asks,
 * the core calls the server and pulls in the code, queries the database,
 * collects the results, and answers the browser.
 */
const transfers: { wire: number; toCore: boolean; start: number; end: number; tone: Tone; label?: string }[] = [
  { wire: 0, toCore: true, start: 0.02, end: 0.14, tone: "request", label: "GET /api" },
  { wire: 1, toCore: false, start: 0.17, end: 0.29, tone: "request" },
  { wire: 2, toCore: true, start: 0.17, end: 0.29, tone: "logic", label: "fn()" },
  { wire: 3, toCore: false, start: 0.33, end: 0.45, tone: "query", label: "db.find()" },
  { wire: 3, toCore: true, start: 0.5, end: 0.62, tone: "data", label: "{ data }" },
  { wire: 1, toCore: true, start: 0.5, end: 0.62, tone: "data" },
  { wire: 0, toCore: false, start: 0.68, end: 0.8, tone: "response", label: "200 OK" },
];

const tones: Record<Tone, string> = {
  request: "#38bdf8",
  logic: "#f472b6",
  query: "#a78bfa",
  data: "#c4b5fd",
  response: "#34d399",
};

const CYCLE = "7s";
const FADE = 0.015;

const t = (n: number) => Math.min(1, Math.max(0, n)).toFixed(3);

/** keyTimes/values for something that is off, then on from `from` to `to`, then off again. */
function visibleWindow(from: number, to: number, on = 1) {
  return {
    keyTimes: [0, from - FADE, from, to, to + FADE, 1].map(t).join(";"),
    values: [0, 0, on, on, 0, 0].join(";"),
  };
}

/** keyTimes/values for a quick burst that starts at `at`. */
function burst(at: number, length = 0.09) {
  return [0, at, at + length, 1].map(t).join(";");
}

export default function HeroCircuit() {
  // The core lights up whenever something arrives at it.
  const coreHits = transfers.filter((transfer) => transfer.toCore).map((transfer) => transfer.end);
  const coreTimes = [...new Set(coreHits)].sort((a, b) => a - b);
  const coreKeyTimes = ["0", ...coreTimes.flatMap((time) => [t(time), t(time + 0.035), t(time + 0.12)]), "1"];
  const coreValues = ["0", ...coreTimes.flatMap(() => ["0", "0.6", "0"]), "0"];

  return (
    <svg className={styles.connectionEffect} viewBox="0 0 1200 900" aria-hidden="true" focusable="false">
      <defs>
        {wires.map(({ id, d }) => (
          <path key={id} id={`hero-wire-${id}`} d={d} />
        ))}
      </defs>

      {/* Data streaming along every wire, all the time. */}
      {wires.map(({ id, d }) => (
        <path key={id} className={styles.wireFlow} d={d} />
      ))}

      {/* A wire glows while a packet crosses it. */}
      {transfers.map(({ wire, start, end, tone }, index) => (
        <path key={`lit-${index}`} className={styles.wireLit} d={wires[wire].d} stroke={tones[tone]} opacity="0">
          <animate attributeName="opacity" dur={CYCLE} repeatCount="indefinite" {...visibleWindow(start, end, 0.85)} />
        </path>
      ))}

      <ellipse className={styles.coreGlow} cx="598" cy="490" rx="105" ry="78" opacity="0">
        <animate attributeName="opacity" dur={CYCLE} repeatCount="indefinite" keyTimes={coreKeyTimes.join(";")} values={coreValues.join(";")} />
      </ellipse>

      {/* A ring spreads from the core each time data reaches it. */}
      {coreTimes.map((time) => (
        <ellipse key={`core-${time}`} className={styles.ripple} cx="598" cy="500" rx="110" ry="64" stroke="#a78bfa" opacity="0">
          <animate attributeName="rx" dur={CYCLE} repeatCount="indefinite" keyTimes={burst(time, 0.14)} values="110;110;190;190" />
          <animate attributeName="ry" dur={CYCLE} repeatCount="indefinite" keyTimes={burst(time, 0.14)} values="64;64;112;112" />
          <animate attributeName="opacity" dur={CYCLE} repeatCount="indefinite" keyTimes={burst(time, 0.14)} values="0;0.8;0;0" />
        </ellipse>
      ))}

      {/* Ripples where a packet lands at the browser, server or database. */}
      {transfers
        .filter(({ toCore }) => !toCore)
        .map(({ wire, end, tone }, index) => {
          const [cx, cy] = wires[wire].end;
          return (
            <circle key={`ripple-${index}`} className={styles.ripple} cx={cx} cy={cy} r="8" stroke={tones[tone]} opacity="0">
              <animate attributeName="r" dur={CYCLE} repeatCount="indefinite" keyTimes={burst(end, 0.12)} values="10;10;64;64" />
              <animate attributeName="opacity" dur={CYCLE} repeatCount="indefinite" keyTimes={burst(end, 0.12)} values="0;0.9;0;0" />
            </circle>
          );
        })}

      {/* The packets themselves: a bright core in a soft halo. */}
      {transfers.map(({ wire, toCore, start, end, tone, label }, index) => {
        const [from, to] = toCore ? [0, 1] : [1, 0];
        return (
          <g key={`packet-${index}`} opacity="0">
            {/* Scaled up on small screens so the packet and its label stay readable. */}
            <g className={styles.packetBody}>
              <circle r="24" fill={tones[tone]} opacity="0.25" />
              <circle r="14" fill={tones[tone]} opacity="0.45" />
              <circle className={styles.packet} r="8" fill="#fff" style={{ color: tones[tone] }} />
              {label && (
                <g className={styles.packetLabel} transform="translate(22 -58)">
                  <rect width={label.length * 12.5 + 28} height="36" rx="18" stroke={tones[tone]} />
                  <text x="14" y="24" fill={tones[tone]}>
                    {label}
                  </text>
                </g>
              )}
            </g>
            <animateMotion
              dur={CYCLE}
              repeatCount="indefinite"
              calcMode="linear"
              keyPoints={`${from};${from};${to};${to}`}
              keyTimes={[0, start, end, 1].map(t).join(";")}
            >
              <mpath href={`#hero-wire-${wires[wire].id}`} />
            </animateMotion>
            <animate attributeName="opacity" dur={CYCLE} repeatCount="indefinite" {...visibleWindow(start, end)} />
          </g>
        );
      })}
    </svg>
  );
}
