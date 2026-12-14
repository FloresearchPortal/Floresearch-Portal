import React from "react";
import { AbsoluteFill, Img, staticFile, useCurrentFrame } from "remotion";
import { COLOR, FONT, W } from "../theme";
import { prog, reveal } from "./anim";

export const PAD = 84;

/** Mint paper with faint ruled lines, like the reference. */
export const Paper: React.FC<{ children?: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill
    style={{
      backgroundColor: COLOR.paper,
      backgroundImage: `repeating-linear-gradient(0deg, ${COLOR.rule} 0px, ${COLOR.rule} 2px, transparent 2px, transparent 26px)`,
    }}
  >
    {children}
  </AbsoluteFill>
);

/** Text with *accent* words rendered in italic crimson. */
/**
 * Headline markup: *word* = Floret amber accent, ~word~ = red (falling),
 * ^word^ = green (rising). Accents are italic, like the reference style.
 */
export const Accent: React.FC<{ text: string }> = ({ text }) => (
  <>
    {text.split(/(\*[^*]+\*|~[^~]+~|\^[^^]+\^)/g).map((part, i) => {
      const mark = part[0];
      const wrapped = part.length > 2 && ["*", "~", "^"].includes(mark) && part.endsWith(mark);
      if (!wrapped) return <React.Fragment key={i}>{part}</React.Fragment>;
      const color = mark === "*" ? COLOR.accent : mark === "~" ? COLOR.down : COLOR.up;
      return (
        <span key={i} style={{ fontStyle: "italic", color }}>
          {part.slice(1, -1)}
        </span>
      );
    })}
  </>
);

export const Tag: React.FC<{ text: string; size?: number; style?: React.CSSProperties }> = ({
  text,
  size = 30,
  style,
}) => (
  <div
    style={{
      display: "inline-block",
      background: COLOR.gold,
      color: COLOR.tagText,
      fontFamily: FONT.head,
      fontStyle: "italic",
      fontWeight: 700,
      fontSize: size,
      padding: `${size * 0.18}px ${size * 0.6}px`,
      clipPath: "polygon(6% 0, 100% 0, 94% 100%, 0 100%)",
      ...style,
    }}
  >
    {text}
  </div>
);

export const Headline: React.FC<{ text: string; start?: number; size?: number; top?: number }> = ({
  text,
  start = 0,
  size = 84,
  top = 250,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: PAD,
        right: PAD,
        top,
        fontFamily: FONT.head,
        fontSize: size,
        fontWeight: 600,
        letterSpacing: -1.5,
        lineHeight: 1.12,
        color: COLOR.ink,
        whiteSpace: "pre-line",
        ...reveal(frame, start, 16),
      }}
    >
      <Accent text={text} />
    </div>
  );
};

export const Footnote: React.FC<{ text: string; sample?: boolean; top?: number; center?: boolean; start?: number }> = ({
  text,
  sample,
  top = 1480,
  center,
  start = 6,
}) => {
  const frame = useCurrentFrame();
  return (
    <div
      style={{
        position: "absolute",
        left: PAD,
        right: PAD,
        top,
        fontFamily: FONT.body,
        fontWeight: 600,
        fontSize: 25,
        lineHeight: 1.35,
        color: COLOR.muted,
        textAlign: center ? "center" : "left",
        opacity: prog(frame, start, 14),
      }}
    >
      {text}
      {sample ? (
        <span style={{ color: COLOR.down }}> Sample figures for template preview: replace before publishing.</span>
      ) : null}
    </div>
  );
};

/** Standard scene frame: paper, tag top-left, headline, footnote, plus a full-size SVG layer. */
export const SceneFrame: React.FC<{
  tag: string;
  headline?: string;
  footnote?: string;
  sample?: boolean;
  svg?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ tag, headline, footnote, sample, svg, children }) => (
  <Paper>
    <div style={{ position: "absolute", left: PAD, top: 160, display: "flex", alignItems: "center", gap: 16 }}>
      <Img src={staticFile("brand/floret-icon.png")} style={{ width: 52, height: 49 }} />
      <Tag text={tag} size={28} />
    </div>
    {headline ? <Headline text={headline} /> : null}
    <svg
      width={W}
      height={1920}
      viewBox={`0 0 ${W} 1920`}
      style={{ position: "absolute", inset: 0, overflow: "visible" }}
    >
      {svg}
    </svg>
    {children}
    {footnote ? <Footnote text={footnote} sample={sample} /> : null}
  </Paper>
);

/** Absolutely positioned text helper. anchor: where (x,y) sits on the text box. */
export const Txt: React.FC<{
  x: number;
  y: number;
  children: React.ReactNode;
  font?: "head" | "body" | "hand";
  size?: number;
  weight?: number;
  color?: string;
  italic?: boolean;
  anchor?: "left" | "center" | "right";
  valign?: "top" | "middle" | "bottom";
  style?: React.CSSProperties;
  width?: number;
}> = ({
  x,
  y,
  children,
  font = "body",
  size = 34,
  weight,
  color = COLOR.ink,
  italic,
  anchor = "left",
  valign = "top",
  style,
  width,
}) => {
  const tx = anchor === "left" ? "0%" : anchor === "center" ? "-50%" : "-100%";
  const ty = valign === "top" ? "0%" : valign === "middle" ? "-50%" : "-100%";
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        transform: `translate(${tx}, ${ty})`,
        fontFamily: FONT[font],
        fontSize: size,
        fontWeight: weight ?? (font === "body" ? 700 : font === "hand" ? 700 : 600),
        fontStyle: italic ? "italic" : "normal",
        color,
        whiteSpace: width ? "normal" : "nowrap",
        width,
        textAlign: anchor,
        lineHeight: 1.15,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
