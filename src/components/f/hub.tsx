import { Icon } from "./icon";
import { particles } from "./particles";
import { serviceSlugs } from "@/lib/services";
import { serviceIcon } from "@/lib/f/links";
import type { Common } from "@/lib/f/content";

/* Figma hero visual, 640x620. Node order follows serviceSlugs; positions and connector ends are 1:1 from the file. */
const nodes: [number, number][] = [[238, 40], [440, 184], [36, 184], [364, 422], [112, 422]];
const ends: [number, number][] = [[320, 92], [522, 236], [118, 236], [446, 474], [194, 474]];
const C = [320, 300] as const;

export function Hub({ hub, locale }: { hub: Common["hub"]; locale: string }) {
  return (
    <div className="f-hub" data-r>
      <svg className="f-hub__svg" viewBox="0 0 640 620" aria-hidden focusable="false">
        <defs>
          {ends.map(([x, y], i) => (
            <linearGradient key={i} id={`f-hl-${i}`} gradientUnits="userSpaceOnUse" x1={C[0]} y1={C[1]} x2={x} y2={y}>
              <stop offset="0" stopColor="#31b9ff" stopOpacity="0.9" />
              <stop offset="1" stopColor="#0d4a8f" stopOpacity="0.22" />
            </linearGradient>
          ))}
        </defs>
        <circle cx={C[0]} cy={C[1]} r="290" fill="none" stroke="#0d4a8f" strokeOpacity="0.09" />
        <g className="f-hub__ring f-hub__ring--spin">
          <circle cx={C[0]} cy={C[1]} r="212" fill="none" stroke="#31b9ff" strokeOpacity="0.4" strokeDasharray="2 7" />
        </g>
        <circle cx={C[0]} cy={C[1]} r="122" fill="none" stroke="#31b9ff" strokeOpacity="0.45" />
        {particles.map(([halo, x, y, r, c, o], i) => (
          <circle
            key={i}
            className="f-hub__p"
            cx={x}
            cy={y}
            r={halo ? r * 2.2 : r}
            fill={c}
            fillOpacity={halo ? o * 0.35 : o}
            style={{ ["--t" as string]: `${7 + (i % 6)}s`, ["--dl" as string]: `${-(i % 9)}s`, ["--dx" as string]: `${(i % 5) - 2}px`, ["--dy" as string]: `${-4 - (i % 7)}px` }}
          />
        ))}
        {ends.map(([x, y], i) => (
          <g key={i}>
            <line x1={C[0]} y1={C[1]} x2={x} y2={y} stroke={`url(#f-hl-${i})`} strokeWidth="1.5" />
            <path className="f-hub__pulse" d={`M${C[0]} ${C[1]}L${x} ${y}`} stroke="#31b9ff" strokeWidth="2.5" strokeLinecap="round" fill="none" style={{ ["--d" as string]: i }} />
            {/* Data flowing: one dot node -> core, one core -> node, staggered per connector. */}
            <circle className="f-hub__dot" r="4" fill="#31b9ff">
              <animateMotion dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${i * 0.55}s`} repeatCount="indefinite" path={`M${x} ${y}L${C[0]} ${C[1]}`} />
              <animate attributeName="opacity" values="0;1;1;0" keyTimes="0;0.15;0.8;1" dur={`${2.6 + (i % 3) * 0.5}s`} begin={`${i * 0.55}s`} repeatCount="indefinite" />
            </circle>
            <circle className="f-hub__dot f-hub__dot--out" r="3" fill="#0d4a8f">
              <animateMotion dur={`${3.4 + (i % 2) * 0.6}s`} begin={`${1.3 + i * 0.7}s`} repeatCount="indefinite" path={`M${C[0]} ${C[1]}L${x} ${y}`} />
              <animate attributeName="opacity" values="0;0.9;0.9;0" keyTimes="0;0.2;0.85;1" dur={`${3.4 + (i % 2) * 0.6}s`} begin={`${1.3 + i * 0.7}s`} repeatCount="indefinite" />
            </circle>
          </g>
        ))}
      </svg>
      <span className="f-hub__glow" aria-hidden />
      <div className="f-hub__core">
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/f/logo.webp" alt="AI4U" width={108} height={36} decoding="async" />
          <span className="f-hub__label">{hub.label}</span>
        </div>
      </div>
      {serviceSlugs.map((slug, i) => (
        <a key={slug} href={`/${locale}/services/${slug}`} className="f-node" style={{ left: `${((nodes[i]?.[0] ?? 0) / 640) * 100}%`, top: `${((nodes[i]?.[1] ?? 0) / 620) * 100}%` }}>
          <span className="f-chip" aria-hidden>
            <Icon name={serviceIcon[slug]} size={20} />
          </span>
          <span className="f-node__t">{hub.nodes[i]}</span>
        </a>
      ))}
      <p className="f-pill f-hub__tag f-label">
        <span className="f-pill__dot" aria-hidden />
        {hub.tag}
      </p>
    </div>
  );
}
