import React from "react";
import { AbsoluteFill, Img, staticFile } from "remotion";
import { COLOR, FONT, W } from "../theme";
import { prog, reveal, useVFrame } from "./anim";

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
  const frame = useVFrame();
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
  const frame = useVFrame();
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

/** Simple studio-mic glyph. */
export const MicIcon: React.FC<{ size?: number; color?: string }> = ({ size = 32, color = COLOR.ink }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <rect x="8.5" y="2.5" width="7" height="12" rx="3.5" fill={color} />
    <path d="M5 11a7 7 0 0 0 14 0" />
    <line x1="12" y1="18" x2="12" y2="21.5" />
    <line x1="8" y1="21.5" x2="16" y2="21.5" />
  </svg>
);

/** "Voice of" lower-third card for the presenter. */
export const NameCard: React.FC<{ name: string; role: string; start: number; top: number }> = ({ name, role, start, top }) => {
  const f = useVFrame();
  const p = prog(f, start, 24);
  return (
    <div
      style={{
        position: "absolute",
        left: PAD,
        right: PAD,
        top,
        display: "flex",
        alignItems: "center",
        gap: 26,
        background: "#FFFFFF",
        border: `2px solid ${COLOR.faint}`,
        borderLeft: `12px solid ${COLOR.gold}`,
        borderRadius: 18,
        padding: "22px 30px",
        boxShadow: "0 14px 32px rgba(60, 45, 10, 0.10)",
        opacity: p,
        translate: `${(1 - p) * -60}px 0px`,
      }}
    >
      <div
        style={{
          width: 84,
          height: 84,
          borderRadius: 42,
          background: COLOR.gold,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexShrink: 0,
        }}
      >
        <MicIcon size={46} color={COLOR.ink} />
      </div>
      <div>
        <div style={{ fontFamily: FONT.body, fontWeight: 800, fontSize: 24, letterSpacing: 3, color: COLOR.accent }}>VOICE OF</div>
        <div style={{ fontFamily: FONT.head, fontWeight: 600, fontSize: 50, color: COLOR.ink, lineHeight: 1.1 }}>{name}</div>
        <div style={{ fontFamily: FONT.body, fontWeight: 700, fontSize: 30, color: COLOR.muted }}>{role}</div>
      </div>
    </div>
  );
};

/** Standard scene frame: paper, tag top-left, headline, footnote, plus a full-size SVG layer. */
export const SceneFrame: React.FC<{
  tag: string;
  byline?: string;
  headline?: string;
  footnote?: string;
  sample?: boolean;
  svg?: React.ReactNode;
  children?: React.ReactNode;
}> = ({ tag, byline, headline, footnote, sample, svg, children }) => (
  <Paper>
    {byline ? (
      <div style={{ position: "absolute", right: PAD, top: 166, display: "flex", alignItems: "center", gap: 8, fontFamily: FONT.body, fontWeight: 700, fontSize: 26, color: COLOR.muted }}>
        <MicIcon size={28} color={COLOR.accent} />
        {byline}
      </div>
    ) : null}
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
