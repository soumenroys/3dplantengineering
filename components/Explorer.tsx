// components/Explorer.tsx
// "From satellite to underground" (Chapter 6). Nine capture and modelling
// layers drawn as one scene; click a number or a row to see what it is and
// how it joins the 3D plant model. "Play the tour" walks through all nine.
"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { LAYERS } from "@/lib/book";

type Key = (typeof LAYERS)[number]["key"];

// Hotspot positions in the 800×470 scene.
const POS: Record<Key, [number, number]> = {
  sat: [150, 46],
  gis: [92, 262],
  air: [352, 58],
  drone: [598, 104],
  lidar: [726, 250],
  bim: [470, 196],
  holo: [232, 196],
  gpr: [520, 352],
  twin: [716, 150],
};

export default function Explorer() {
  const [on, setOn] = useState<Key>("bim");
  const [tour, setTour] = useState(false);
  const idx = LAYERS.findIndex((l) => l.key === on);
  const L = LAYERS[idx];

  useEffect(() => {
    if (!tour) return;
    const id = setInterval(() => {
      setOn((k) => {
        const i = LAYERS.findIndex((l) => l.key === k);
        if (i === LAYERS.length - 1) {
          setTour(false);
          return k;
        }
        return LAYERS[i + 1].key;
      });
    }, 3200);
    return () => clearInterval(id);
  }, [tour]);

  const pick = (k: Key) => {
    setTour(false);
    setOn(k);
  };
  const g = (k: Key) => (on === k ? "lit" : "dim");

  return (
    <div className="explorer">
      <div className="card scene">
        <svg viewBox="0 0 800 470" role="img" aria-label="Scene of a plant with satellite, aircraft, drone, laser scanner, ground radar and digital twin">
          <defs>
            <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--chip)" />
              <stop offset="1" stopColor="var(--card)" />
            </linearGradient>
            <linearGradient id="soil" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#B8916A" stopOpacity=".55" />
              <stop offset="1" stopColor="#7A5A3C" stopOpacity=".55" />
            </linearGradient>
            <linearGradient id="beam" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="var(--accent)" stopOpacity=".45" />
              <stop offset="1" stopColor="var(--accent)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <rect width="800" height="300" fill="url(#sky)" />
          <rect y="300" width="800" height="170" fill="url(#soil)" />
          <line x1="0" y1="300" x2="800" y2="300" stroke="var(--ink2)" strokeOpacity=".35" />
          {/* strata lines */}
          <path d="M0 360 Q200 350 400 362 T800 356" stroke="#6b4b2e" strokeOpacity=".3" fill="none" />
          <path d="M0 420 Q220 410 420 424 T800 416" stroke="#6b4b2e" strokeOpacity=".3" fill="none" />

          {/* 1 Satellite */}
          <g className={g("sat")}>
            <g className="float-s">
              <rect x="138" y="28" width="24" height="16" rx="3" fill="var(--ink2)" />
              <rect x="104" y="31" width="30" height="10" fill="var(--accent)" />
              <rect x="166" y="31" width="30" height="10" fill="var(--accent)" />
            </g>
            <path d="M150 46 L40 300 L300 300 Z" fill="url(#beam)" className="pulse" />
          </g>

          {/* 2 GIS map plane */}
          <g className={g("gis")}>
            <path d="M20 296 L70 266 L190 266 L150 296 Z" fill="var(--accent)" fillOpacity=".12" stroke="var(--accent)" strokeOpacity=".6" />
            {[0, 1, 2, 3].map((i) => (
              <line key={i} x1={40 + i * 30} y1="296" x2={80 + i * 30} y2="266" stroke="var(--accent)" strokeOpacity=".35" />
            ))}
            <line x1="45" y1="281" x2="170" y2="281" stroke="var(--accent)" strokeOpacity=".35" />
            <path d="M92 250 c-7 0 -11 5 -11 10 c0 8 11 18 11 18 s11 -10 11 -18 c0 -5 -4 -10 -11 -10z" fill="var(--warm)" />
          </g>

          {/* 3 Aircraft with stereo photo cones */}
          <g className={g("air")}>
            <g className="fly">
              <path d="M330 60 l40 0 l10 -6 l4 0 l-4 10 l-50 2 z" fill="var(--ink2)" />
              <path d="M348 58 l-6 -10 l8 0 l10 10 z" fill="var(--ink2)" />
            </g>
            <path d="M345 66 L280 300 L380 300 Z" fill="url(#beam)" />
            <path d="M365 66 L330 300 L440 300 Z" fill="url(#beam)" />
          </g>

          {/* 4 Drone */}
          <g className={g("drone")}>
            <g className="hover">
              <rect x="586" y="100" width="24" height="8" rx="3" fill="var(--ink2)" />
              <line x1="574" y1="98" x2="622" y2="98" stroke="var(--ink2)" strokeWidth="2" />
              <ellipse cx="574" cy="96" rx="9" ry="2" fill="var(--accent)" />
              <ellipse cx="622" cy="96" rx="9" ry="2" fill="var(--accent)" />
            </g>
            <path d="M598 110 L540 230 L660 230 Z" fill="url(#beam)" className="pulse" />
          </g>

          {/* 6 The plant (BIM) */}
          <g className={g("bim")} style={{ opacity: on === "bim" ? 1 : 0.85 }}>
            <rect x="380" y="214" width="70" height="86" fill="var(--card)" stroke="var(--ink2)" />
            <rect x="388" y="224" width="12" height="10" fill="var(--accent)" fillOpacity=".5" />
            <rect x="408" y="224" width="12" height="10" fill="var(--accent)" fillOpacity=".5" />
            <rect x="428" y="224" width="12" height="10" fill="var(--accent)" fillOpacity=".5" />
            <rect x="462" y="150" width="20" height="150" rx="8" fill="var(--card)" stroke="var(--ink2)" />
            <line x1="462" y1="180" x2="482" y2="180" stroke="var(--ink2)" />
            <line x1="462" y1="210" x2="482" y2="210" stroke="var(--ink2)" />
            <line x1="462" y1="240" x2="482" y2="240" stroke="var(--ink2)" />
            <ellipse cx="530" cy="266" rx="26" ry="8" fill="var(--card)" stroke="var(--ink2)" />
            <rect x="504" y="236" width="52" height="30" fill="var(--card)" stroke="var(--ink2)" />
            <ellipse cx="530" cy="236" rx="26" ry="8" fill="var(--chip)" stroke="var(--ink2)" />
            <circle cx="590" cy="262" r="26" fill="var(--card)" stroke="var(--ink2)" />
            <path d="M450 258 H504 M482 200 H600 V236" stroke="var(--warm)" strokeWidth="3" fill="none" />
            <path d="M556 252 H566" stroke="var(--warm)" strokeWidth="3" />
            <rect x="372" y="296" width="250" height="4" fill="var(--ink2)" fillOpacity=".4" />
          </g>

          {/* 5 LiDAR scanner on tripod */}
          <g className={g("lidar")}>
            <path d="M726 270 l-12 30 M726 270 l12 30 M726 270 v30" stroke="var(--ink2)" strokeWidth="2" />
            <rect x="718" y="252" width="16" height="18" rx="3" fill="var(--ink2)" />
            {[0, 1, 2, 3, 4, 5].map((i) => (
              <line key={i} x1="718" y1="260" x2={600 - i * 18} y2={170 + i * 22} stroke="var(--accent)" strokeDasharray="2 5" className="scan" />
            ))}
          </g>

          {/* 7 Holographic model */}
          <g className={g("holo")}>
            <rect x="214" y="288" width="36" height="10" rx="3" fill="var(--ink2)" />
            <path d="M232 288 L200 200 L264 200 Z" fill="var(--accent)" fillOpacity=".08" />
            <g className="spin-h" stroke="var(--accent)" fill="none" strokeWidth="1.4">
              <rect x="214" y="210" width="20" height="26" />
              <rect x="238" y="196" width="8" height="40" rx="3" />
              <ellipse cx="222" cy="210" rx="10" ry="3" />
            </g>
          </g>

          {/* 8 GPR cart and buried services */}
          <g className={g("gpr")}>
            <rect x="500" y="286" width="40" height="12" rx="3" fill="var(--ink2)" />
            <circle cx="506" cy="299" r="4" fill="var(--ink)" />
            <circle cx="534" cy="299" r="4" fill="var(--ink)" />
            <line x1="540" y1="286" x2="560" y2="268" stroke="var(--ink2)" strokeWidth="2" />
            {[0, 1, 2].map((i) => (
              <path key={i} d={`M${500 - i * 14} ${312 + i * 12} Q520 ${330 + i * 16} ${540 + i * 14} ${312 + i * 12}`} stroke="var(--accent)" fill="none" className="wave" style={{ animationDelay: `${i * 0.3}s` }} />
            ))}
            <circle cx="470" cy="388" r="10" fill="none" stroke="var(--warm)" strokeWidth="3" />
            <circle cx="560" cy="404" r="7" fill="none" stroke="var(--warm)" strokeWidth="3" />
            <line x1="300" y1="388" x2="460" y2="388" stroke="var(--warm)" strokeWidth="3" strokeDasharray="10 6" />
            <rect x="610" y="372" width="70" height="16" fill="var(--ink2)" fillOpacity=".35" />
          </g>

          {/* 9 Digital twin screen */}
          <g className={g("twin")}>
            <rect x="680" y="126" width="84" height="56" rx="6" fill="var(--card)" stroke="var(--ink2)" />
            <polyline points="688,170 700,158 712,164 724,146 736,152 756,138" fill="none" stroke="var(--accent)" strokeWidth="2" />
            <circle cx="756" cy="138" r="3" fill="var(--warm)" className="blink" />
            <path d="M680 160 C640 170 620 190 600 236" stroke="var(--accent)" strokeDasharray="4 4" fill="none" className="flow" />
          </g>

          {/* Numbered hotspots */}
          {LAYERS.map((l, i) => {
            const [x, y] = POS[l.key];
            return (
              <g
                key={l.key}
                className={`hot${on === l.key ? " on" : ""}`}
                onClick={() => pick(l.key)}
                role="button"
                tabIndex={0}
                aria-label={l.name}
                onKeyDown={(e) => (e.key === "Enter" || e.key === " ") && pick(l.key)}
              >
                <circle className="ring" cx={x} cy={y} r="13" />
                <text x={x} y={y + 4} textAnchor="middle">
                  {i + 1}
                </text>
              </g>
            );
          })}
        </svg>
        <style>{`
          .scene .float-s{animation:fs 6s ease-in-out infinite}
          @keyframes fs{50%{transform:translate(6px,3px)}}
          .scene .fly{animation:fly 7s ease-in-out infinite}
          @keyframes fly{50%{transform:translateX(16px)}}
          .scene .hover{animation:hv 2.4s ease-in-out infinite}
          @keyframes hv{50%{transform:translateY(-5px)}}
          .scene .pulse{animation:pu 2.6s ease-in-out infinite}
          @keyframes pu{50%{opacity:.45}}
          .scene .scan{animation:sc 1.2s linear infinite}
          @keyframes sc{to{stroke-dashoffset:-14}}
          .scene .flow{animation:sc 1s linear infinite}
          .scene .wave{animation:wv 1.8s ease-out infinite}
          @keyframes wv{0%{opacity:0}30%{opacity:1}100%{opacity:0}}
          .scene .blink{animation:bl 1.2s steps(2) infinite}
          @keyframes bl{50%{opacity:0}}
          .scene .spin-h{transform-origin:232px 216px;animation:sh 5s linear infinite}
          @keyframes sh{0%{transform:scaleX(1)}50%{transform:scaleX(-1)}100%{transform:scaleX(1)}}
        `}</style>
      </div>

      <div>
        <div className="layer-list" role="group" aria-label="Techniques">
          {LAYERS.map((l, i) => (
            <button key={l.key} aria-pressed={on === l.key} onClick={() => pick(l.key)}>
              <i>{i + 1}</i>
              <span>{l.name}</span>
              <small>{l.scale}</small>
            </button>
          ))}
        </div>
        <div className="card detail" aria-live="polite">
          <div className="kick">
            {idx + 1} of {LAYERS.length} · {L.scale}
          </div>
          <h3>{L.name}</h3>
          <p>
            <b>What it is.</b> {L.what}
          </p>
          <p>
            <b>How it joins the 3D model.</b> {L.how}
          </p>
          <div className="tour">
            <button className="btn ghost" style={{ padding: "8px 14px" }} onClick={() => (tour ? setTour(false) : (setOn(LAYERS[0].key), setTour(true)))}>
              {tour ? "Pause tour" : "▶ Play the tour"}
            </button>
            <Link className="btn ghost" style={{ padding: "8px 14px" }} href={L.key === "bim" ? "/chapters/modelling-approach-data-intelligence" : "/chapters/digitalization"}>
              Read in Chapter {L.key === "bim" ? 3 : 6} →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
