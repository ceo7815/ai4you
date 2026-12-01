import type { ServiceSlug } from "@/lib/services";

/** Positions are percent of the cropped 3D hub image (labels sit in the lower half of each glass card). */
const tiles: { slug: ServiceSlug; x: number; y: number; cx: number; cy: number }[] = [
  { slug: "ai-agents", x: 36.2, y: 28.2, cx: 35.5, cy: 18 },
  { slug: "conversational-ai", x: 74.8, y: 28.2, cx: 73.5, cy: 18 },
  { slug: "ai-video-content", x: 24.3, y: 61.5, cx: 22.5, cy: 54 },
  { slug: "ai-systems-automation", x: 87.0, y: 61.5, cx: 84.5, cy: 53 },
  { slug: "ai-strategy-consulting", x: 54.5, y: 85.0, cx: 54.5, cy: 79 },
];

/** The glowing core tile in the image. */
const CORE = { x: 53.4, y: 46 };

export function HeroVisual({ labels, caption }: { labels: Record<string, string>; caption: string }) {
  return (
    <div className="r-hero-visual" aria-label={caption} data-pointer-root>
      <div className="r-hero-hub" dir="ltr" data-parallax="-6">
        <div className="p-hub-layer" data-depth="-14">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="r-hero-bg"
            src="/img/hero-hub.webp"
            srcSet="/img/hero-hub-sm.webp 900w, /img/hero-hub.webp 1043w"
            sizes="(max-width: 959px) 100vw, 62vw"
            width={1043}
            height={612}
            alt=""
            fetchPriority="high"
          />
          {/* Live layer: each service lights up in turn and a pulse travels to it from the core. */}
          <span className="p-core" style={{ left: `${CORE.x}%`, top: `${CORE.y}%` }} aria-hidden>
            <i />
            <i />
          </span>
          {tiles.map((tile, i) => (
            <span key={`${tile.slug}-fx`} aria-hidden>
              <span className="p-halo" style={{ left: `${tile.cx}%`, top: `${tile.cy}%`, ["--n" as string]: i }} />
              <span
                className="p-flow"
                style={{
                  ["--n" as string]: i,
                  ["--fx" as string]: `${(tile.cx - CORE.x).toFixed(1)}%`,
                  ["--fy" as string]: `${(tile.cy - CORE.y).toFixed(1)}%`,
                }}
              >
                <b style={{ left: `${CORE.x}%`, top: `${CORE.y}%` }} />
              </span>
            </span>
          ))}
          {tiles.map((tile, i) => (
            <span
              key={tile.slug}
              className="r-hero-label"
              style={{ left: `${tile.x}%`, top: `${tile.y}%`, ["--n" as string]: i }}
            >
              {labels[tile.slug]}
            </span>
          ))}
        </div>
      </div>
      <span className="p-glint" aria-hidden data-depth="18" />
    </div>
  );
}
