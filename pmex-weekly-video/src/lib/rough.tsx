import React, { useId, useMemo } from "react";
import rough from "roughjs";
import type { Drawable, Options } from "roughjs/bin/core";
import { COLOR } from "../theme";

const gen = rough.generator();

export const baseOpts = (o: Options = {}): Options => ({
  roughness: 1.1,
  bowing: 0.8,
  stroke: COLOR.ink,
  strokeWidth: 3,
  hachureGap: 9,
  fillWeight: 2,
  hachureAngle: -41,
  disableMultiStroke: false,
  preserveVertices: true,
  ...o,
});

type ShapeFn = (g: typeof gen) => Drawable;

type Wipe = "ltr" | "rtl" | "ttb" | "btt";

const setBounds = (ops: { data: number[] }[]) => {
  let x0 = Infinity, y0 = Infinity, x1 = -Infinity, y1 = -Infinity;
  for (const op of ops) {
    for (let i = 0; i + 1 < op.data.length; i += 2) {
      x0 = Math.min(x0, op.data[i]); x1 = Math.max(x1, op.data[i]);
      y0 = Math.min(y0, op.data[i + 1]); y1 = Math.max(y1, op.data[i + 1]);
    }
  }
  return { x0: x0 - 4, y0: y0 - 4, x1: x1 + 4, y1: y1 + 4 };
};

const wipeRect = (b: ReturnType<typeof setBounds>, p: number, dir: Wipe) => {
  const w = b.x1 - b.x0;
  const h = b.y1 - b.y0;
  if (dir === "ltr") return { x: b.x0, y: b.y0, width: w * p, height: h };
  if (dir === "rtl") return { x: b.x1 - w * p, y: b.y0, width: w * p, height: h };
  if (dir === "ttb") return { x: b.x0, y: b.y0, width: w, height: h * p };
  return { x: b.x0, y: b.y1 - h * p, width: w, height: h * p };
};

/**
 * Renders a rough.js drawable as SVG with a smooth "pen drawing" reveal.
 * - Outline: rough.js draws each edge twice (two pen passes). Both passes are
 *   traced together in one sweep, so lines draw once, smoothly (no re-draw stutter).
 * - Hachure fill: revealed with a soft wipe instead of line-by-line flicker.
 * `progress` animates the outline, `fillProgress` the fill.
 */
export const RoughShape: React.FC<{
  make: ShapeFn;
  deps: unknown[];
  progress?: number;
  fillProgress?: number;
  opacity?: number;
  wipe?: Wipe;
}> = ({ make, deps, progress = 1, fillProgress, opacity = 1, wipe = "ltr" }) => {
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const drawable = useMemo(() => make(gen), deps);
  const uid = "c" + useId().replace(/[^a-zA-Z0-9]/g, "");
  const fp = fillProgress ?? progress;
  const o = drawable.options;
  return (
    <g opacity={opacity}>
      {drawable.sets.map((set, i) => {
        const d = gen.opsToPath(set, o.fixedDecimalPlaceDigits);
        if (set.type === "fillSketch" || set.type === "fillPath") {
          if (fp <= 0) return null;
          const b = setBounds(set.ops);
          const id = `${uid}-${i}`;
          return (
            <g key={i}>
              <clipPath id={id}>
                <rect {...wipeRect(b, fp, wipe)} />
              </clipPath>
              {set.type === "fillSketch" ? (
                <path d={d} fill="none" stroke={o.fill} strokeWidth={o.fillWeight} strokeLinecap="round" clipPath={`url(#${id})`} />
              ) : (
                <path d={d} fill={o.fill} stroke="none" clipPath={`url(#${id})`} />
              )}
            </g>
          );
        }
        if (progress <= 0) return null;
        // Split the two pen passes so they draw simultaneously.
        const subs = d.split(/(?=M)/).filter((x) => x.trim());
        const doubled = !o.disableMultiStroke && subs.length >= 2 && subs.length % 2 === 0;
        const passes = doubled
          ? [subs.filter((_, k) => k % 2 === 0).join(" "), subs.filter((_, k) => k % 2 === 1).join(" ")]
          : [d];
        return passes.map((pd, k) => (
          <path
            key={`${i}-${k}`}
            d={pd}
            fill="none"
            stroke={o.stroke}
            strokeWidth={o.strokeWidth}
            strokeLinecap="round"
            strokeLinejoin="round"
            pathLength={1}
            strokeDasharray="1 1"
            strokeDashoffset={1 - progress}
            opacity={k === 1 ? 0.85 : 1}
          />
        ));
      })}
    </g>
  );
};

// Convenience wrappers ------------------------------------------------------

type Common = {
  seed: number;
  progress?: number;
  fillProgress?: number;
  opacity?: number;
  opts?: Options;
  wipe?: Wipe;
};

export const RRect: React.FC<
  Common & { x: number; y: number; w: number; h: number }
> = ({ x, y, w, h, seed, opts, ...rest }) => (
  <RoughShape
    {...rest}
    deps={[x, y, w, h, seed, JSON.stringify(opts)]}
    make={(g) => g.rectangle(x, y, w, h, baseOpts({ seed, ...opts }))}
  />
);

export const RLine: React.FC<
  Common & { x1: number; y1: number; x2: number; y2: number }
> = ({ x1, y1, x2, y2, seed, opts, ...rest }) => (
  <RoughShape
    {...rest}
    deps={[x1, y1, x2, y2, seed, JSON.stringify(opts)]}
    make={(g) => g.line(x1, y1, x2, y2, baseOpts({ seed, ...opts }))}
  />
);

export const RPoly: React.FC<
  Common & { points: [number, number][]; closed?: boolean }
> = ({ points, closed = false, seed, opts, ...rest }) => (
  <RoughShape
    {...rest}
    deps={[JSON.stringify(points), closed, seed, JSON.stringify(opts)]}
    make={(g) =>
      closed
        ? g.polygon(points, baseOpts({ seed, ...opts }))
        : g.linearPath(points, baseOpts({ seed, ...opts }))
    }
  />
);

export const RCircle: React.FC<Common & { cx: number; cy: number; d: number }> = ({
  cx,
  cy,
  d,
  seed,
  opts,
  ...rest
}) => (
  <RoughShape
    {...rest}
    deps={[cx, cy, d, seed, JSON.stringify(opts)]}
    make={(g) => g.circle(cx, cy, d, baseOpts({ seed, ...opts }))}
  />
);

export const RArc: React.FC<
  Common & { cx: number; cy: number; w: number; h: number; start: number; stop: number }
> = ({ cx, cy, w, h, start, stop, seed, opts, ...rest }) => (
  <RoughShape
    {...rest}
    deps={[cx, cy, w, h, start, stop, seed, JSON.stringify(opts)]}
    make={(g) => g.arc(cx, cy, w, h, start, stop, false, baseOpts({ seed, ...opts }))}
  />
);

export const RPath: React.FC<Common & { d: string }> = ({ d, seed, opts, ...rest }) => (
  <RoughShape
    {...rest}
    deps={[d, seed, JSON.stringify(opts)]}
    make={(g) => g.path(d, baseOpts({ seed, ...opts }))}
  />
);

/** A hand-drawn arrow from (x1,y1) to (x2,y2). */
export const RArrow: React.FC<
  Common & { x1: number; y1: number; x2: number; y2: number; head?: number }
> = ({ x1, y1, x2, y2, head = 22, seed, opts, progress = 1, opacity }) => {
  const a = Math.atan2(y2 - y1, x2 - x1);
  const h1: [number, number] = [x2 - head * Math.cos(a - 0.5), y2 - head * Math.sin(a - 0.5)];
  const h2: [number, number] = [x2 - head * Math.cos(a + 0.5), y2 - head * Math.sin(a + 0.5)];
  const shaft = Math.min(1, progress / 0.75);
  const tip = Math.max(0, (progress - 0.75) / 0.25);
  return (
    <g opacity={opacity}>
      <RLine x1={x1} y1={y1} x2={x2} y2={y2} seed={seed} opts={opts} progress={shaft} />
      <RPoly points={[h1, [x2, y2], h2]} seed={seed + 1} opts={opts} progress={tip} />
    </g>
  );
};
