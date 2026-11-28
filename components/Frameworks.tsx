// components/Frameworks.tsx
// Three small interactive tools drawn from the book: the 30/60/90 review path
// with LOD (Chapters 3 and 5), 3D to 7D (Chapter 3), and the Industry 4.0
// levels (Chapter 9).
"use client";

import { useState } from "react";
import Link from "next/link";
import { DIMENSIONS, INDUSTRY40, MILESTONES } from "@/lib/book";

function Maturity() {
  const [s, setS] = useState(0);
  const m = MILESTONES[s];
  const op = (n: number) => (s >= n ? 1 : 0.06);
  return (
    <div className="card tool rv">
      <div className="kick">Chapters 3 &amp; 5</div>
      <h3>From mass model to as-built</h3>
      <div className="mviz" aria-hidden="true">
        <svg viewBox="0 0 300 150">
          {/* 30%: blocks */}
          <g className="g" style={{ opacity: 1 }}>
            <rect x="30" y="70" width="70" height="60" fill="var(--accent)" fillOpacity={s === 0 ? 0.35 : 0.08} stroke="var(--accent)" />
            <rect x="120" y="40" width="40" height="90" fill="var(--accent)" fillOpacity={s === 0 ? 0.35 : 0.08} stroke="var(--accent)" />
            <rect x="180" y="80" width="90" height="50" fill="var(--accent)" fillOpacity={s === 0 ? 0.35 : 0.08} stroke="var(--accent)" />
          </g>
          {/* 60%: structure */}
          <g className="g" style={{ opacity: op(1) }} stroke="var(--ink2)" strokeWidth="2">
            {[30, 65, 100].map((x) => <line key={x} x1={x} y1="70" x2={x} y2="130" />)}
            <line x1="30" y1="100" x2="100" y2="100" />
            {[180, 225, 270].map((x) => <line key={x} x1={x} y1="80" x2={x} y2="130" />)}
            <line x1="180" y1="105" x2="270" y2="105" />
          </g>
          {/* 90%: piping */}
          <g className="g" style={{ opacity: op(2) }} stroke="var(--warm)" strokeWidth="3" fill="none">
            <path d="M100 90 H120 M160 60 H200 V80 M160 110 H180" />
            <path d="M60 130 V140 H230 V130" />
          </g>
          {/* RFC: details */}
          <g className="g" style={{ opacity: op(3) }} fill="var(--warm)">
            <circle cx="110" cy="90" r="4" />
            <circle cx="190" cy="60" r="4" />
            <rect x="140" y="50" width="8" height="8" />
            <path d="M128 40 v-12 h8 v12" fill="none" stroke="var(--ink2)" />
          </g>
          {/* As-built: verified */}
          <g className="g" style={{ opacity: op(4) }}>
            <circle cx="268" cy="30" r="14" fill="var(--accent)" />
            <path d="M261 30 l5 5 l9 -10" stroke="var(--accent-ink)" strokeWidth="3" fill="none" />
          </g>
        </svg>
      </div>
      <div className="big">
        {m.pct}
        <small>{m.lod}</small>
      </div>
      <input className="range" type="range" min={0} max={MILESTONES.length - 1} value={s} onChange={(e) => setS(Number(e.target.value))} aria-label="Model maturity" />
      <div className="ticks">
        {MILESTONES.map((x, i) => (
          <button key={x.pct} className={i === s ? "on" : ""} onClick={() => setS(i)}>
            {x.pct}
          </button>
        ))}
      </div>
      <p className="note">
        <b>{m.name}.</b> {m.text}
      </p>
      <Link className="chip" href="/chapters/modelling-approach-data-intelligence">Read Chapter 3 →</Link>
    </div>
  );
}

function Dimensions() {
  const [d, setD] = useState(0);
  const x = DIMENSIONS[d];
  return (
    <div className="card tool rv">
      <div className="kick">Chapter 3</div>
      <h3>Beyond 3D: time, cost, sustainability, O&amp;M</h3>
      <div className="dims" role="group" aria-label="Dimension">
        {DIMENSIONS.map((y, i) => (
          <button key={y.d} className="chip" aria-pressed={i === d} onClick={() => setD(i)}>
            {y.d}
          </button>
        ))}
      </div>
      <div className="dimstack" aria-hidden="true">
        {DIMENSIONS.map((y, i) => (
          <i key={y.d} className={i <= d ? "on" : ""} />
        ))}
      </div>
      <div className="big">
        {x.d}
        <small>{x.name}</small>
      </div>
      <p className="note">{x.text}</p>
      <p className="note" style={{ minHeight: 0, fontSize: 13, color: "var(--muted)" }}>
        Each dimension adds to the ones before it: {DIMENSIONS.slice(0, d + 1).map((y) => y.name.toLowerCase()).join(" + ")}.
      </p>
      <Link className="chip" href="/chapters/modelling-approach-data-intelligence">Read Chapter 3 →</Link>
    </div>
  );
}

const PCOL = ["#2C5FA8", "#2F79B3", "#2E93B1", "#2FA89A", "#3BAE78", "#4AAE57"];

function Industry40() {
  const [l, setL] = useState(0);
  const x = INDUSTRY40[l];
  return (
    <div className="card tool rv">
      <div className="kick">Chapter 9</div>
      <h3>The Industry 4.0 stack, level by level</h3>
      <div className="pyr" role="group" aria-label="Industry 4.0 levels">
        {INDUSTRY40.map((y, i) => (
          <button
            key={y.lvl}
            className={i === l ? "on" : ""}
            style={{ width: `${44 + i * 11}%`, background: PCOL[i] }}
            onClick={() => setL(i)}
            aria-pressed={i === l}
          >
            {y.name}
            <span>{y.lvl.replace("Level ", "L")}</span>
          </button>
        ))}
      </div>
      <div className="big">
        {x.lvl}
        <small>{x.name}</small>
      </div>
      <p className="note">{x.text}</p>
      <Link className="chip" href="/chapters/digitalization-automation-operations">Read Chapter 9 →</Link>
    </div>
  );
}

export default function Frameworks() {
  return (
    <div className="tri">
      <Maturity />
      <Dimensions />
      <Industry40 />
    </div>
  );
}
