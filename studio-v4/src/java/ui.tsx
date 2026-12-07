// What every "Java Under the Hood" video shares (owner's plan of 2 Dec 2026: Java, then SQL, then
// Spring Boot, one lesson in at most five videos). It keeps look v4's dark editor canvas and adds what
// the reach diagnosis of 13 Nov found missing: something moving and the hook on screen from frame 1,
// a stage that fills the phone down to the captions, word-by-word captions, a music bed and sound
// effects. 1080 x 1920: the stage is y 170..1280, captions sit at y 1290..1500, and the bottom
// 420 px and the right 120 px stay clear of Instagram's and YouTube's own buttons.
import React from "react";
import { Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { C, FONT } from "../theme";
import { FPS, Line, Timeline } from "../timeline";
import { clamp } from "../ui";

export const BRAND = `linear-gradient(90deg, #8b5cf6, ${C.pink} 50%, ${C.orange})`;

/** Code as it is typed: JetBrains Mono would join <= and != into ≤ and ≠. A stylesheet rule, because
 * every `font:` shorthand on an element resets an inherited font-variant-ligatures. */
export const NoLigatures: React.FC = () => <style>{"* { font-variant-ligatures: none !important; }"}</style>;

/** The channel's emblem and wordmark, and the series with this video's number. */
export const SeriesBar: React.FC<{ part: string }> = ({ part }) => (
  <div style={{ position: "absolute", left: 54, right: 54, top: 58, display: "flex", alignItems: "center",
                justifyContent: "space-between" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
      <Img src={staticFile("emblem.jpg")} style={{ width: 58, height: 58, borderRadius: 14 }} />
      <span style={{ font: `800 40px "${FONT.display}"`, color: C.text }}>
        Stack<span style={{ background: `linear-gradient(90deg, ${C.pink}, ${C.orange} 55%, ${C.gold})`,
          WebkitBackgroundClip: "text", color: "transparent" }}>Nova</span>
      </span>
    </div>
    <div style={{ padding: 3, borderRadius: 999, background: BRAND }}>
      <div style={{ font: `700 24px "${FONT.mono}"`, letterSpacing: 2, color: C.text, borderRadius: 999,
                    padding: "9px 20px", background: C.surface, whiteSpace: "nowrap" }}>
        JAVA UNDER THE HOOD · <span style={{ color: C.gold }}>{part}</span>
      </div>
    </div>
  </div>
);

type Chunk = { words: Line["words"]; s: number; e: number };
/** Caption chunks: at most 3 words, or fewer when a word ends a sentence or clause. */
function chunks(line: Line): Chunk[] {
  const out: Chunk[] = [];
  let cur: Line["words"] = [];
  for (const w of line.words) {
    cur.push(w);
    const chars = cur.map((x) => x.w).join(" ").length;
    if (cur.length === 3 || /[.?!:,]$/.test(w.w) || chars > 16) {
      out.push({ words: cur, s: cur[0].s, e: w.e });
      cur = [];
    }
  }
  if (cur.length) out.push({ words: cur, s: cur[0].s, e: cur[cur.length - 1].e });
  return out;
}

/** Word-by-word captions for every line but the hook (its headline is its caption): the chunk being
 * said, with the word being said in yellow and a little lift as it lands. */
export const WordCaptions: React.FC<{ timeline: Timeline }> = ({ timeline }) => {
  const t = useCurrentFrame() / FPS;
  const all = timeline.lines.filter((l) => l.scene !== "hook").flatMap(chunks);
  const i = all.findIndex((c, n) => t >= c.s - 0.04 && (n === all.length - 1 || t < all[n + 1].s - 0.04));
  if (i < 0 || t > all[all.length - 1].e + 0.6) return null;
  const chunk = all[i];
  const enter = interpolate(t, [chunk.s - 0.04, chunk.s + 0.08], [0.88, 1], clamp);
  // about 20 characters fit across at 78 px; a longer chunk (one long word of code) is set smaller
  const chars = chunk.words.map((w) => w.w).join(" ").length;
  const size = chars > 20 ? Math.max(44, Math.round((78 * 20) / chars)) : 78;
  return (
    <div style={{ position: "absolute", left: 60, right: 140, top: 1300, height: 200, display: "flex",
                  alignItems: "center", justifyContent: "center", textAlign: "center" }}>
      <div style={{ transform: `scale(${enter})`, font: `800 ${size}px/1.08 "${FONT.display}"`, letterSpacing: -1,
                    color: C.text, textShadow: "0 6px 28px rgba(0,0,0,.9), 0 2px 0 rgba(0,0,0,.9)" }}>
        {chunk.words.map((w, n) => {
          const on = t >= w.s - 0.03 && t < w.e + 0.05;
          const lift = on ? interpolate(t, [w.s - 0.03, w.s + 0.06], [0, -8], clamp) : 0;
          return (
            <span key={n} style={{ display: "inline-block", marginRight: 20, transform: `translateY(${lift}px)`,
                                   color: on ? C.yellow : C.text }}>{w.w}</span>
          );
        })}
      </div>
    </div>
  );
};

/** One sound effect, `at` frames into the scene it is placed in. */
export const Sfx: React.FC<{ at: number; name: "whoosh" | "pop" | "hit" | "tick" | "ding" | "buzz"; volume?: number }> =
  ({ at, name, volume = 1 }) => (
    <Sequence from={Math.max(0, at)} durationInFrames={FPS * 2} layout="none">
      <Audio src={staticFile(`java/sfx/${name}.wav`)} volume={volume} />
    </Sequence>
  );

/** The music bed, under the voice, faded out over the video's last second and a half. */
export const Bed: React.FC<{ volume?: number }> = ({ volume = 0.12 }) => {
  const { durationInFrames } = useVideoConfig();
  return (
    <Audio src={staticFile("java/sfx/bed.wav")} endAt={durationInFrames}
           volume={(f) => volume * interpolate(f, [durationInFrames - 45, durationInFrames - 1], [1, 0], clamp)} />
  );
};

/** A rounded card on the stage. */
export const Card: React.FC<{ x: number; y: number; w: number; h?: number; color?: string; style?: React.CSSProperties;
                              children: React.ReactNode }> =
  ({ x, y, w, h, color = C.border, style, children }) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: 28,
                  background: C.surface, border: `3px solid ${color}`, boxShadow: "0 26px 60px rgba(0,0,0,.55)", ...style }}>
      {children}
    </div>
  );

/** A class file, drawn as a document with a folded corner. */
export const ClassFile: React.FC<{ x: number; y: number; scale?: number; name?: string; tag?: string; color?: string }> =
  ({ x, y, scale = 1, name = "Hello.class", tag = "bytecode", color = C.purple }) => (
    <div style={{ position: "absolute", left: x, top: y, width: 230, height: 290, transform: `scale(${scale})`,
                  transformOrigin: "50% 50%" }}>
      <svg width={230} height={290} style={{ position: "absolute", inset: 0 }}>
        <path d="M14 4 H168 L226 62 V276 Q226 286 216 286 H14 Q4 286 4 276 V14 Q4 4 14 4 Z" fill={C.raised}
              stroke={color} strokeWidth={5} />
        <path d="M168 4 V52 Q168 62 178 62 H226" fill="none" stroke={color} strokeWidth={5} />
        {[0, 1, 2, 3, 4].map((n) => (
          <rect key={n} x={30} y={96 + n * 30} width={n % 2 ? 120 : 160} height={12} rx={6} fill={color} opacity={0.35} />
        ))}
      </svg>
      <div style={{ position: "absolute", left: 0, right: 0, top: 18, textAlign: "center", font: `800 30px "${FONT.mono}"`,
                    color: C.text, paddingRight: 40 }}>.class</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: -64, textAlign: "center", font: `700 30px "${FONT.mono}"`,
                    color: C.text, whiteSpace: "nowrap" }}>{name}</div>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: 22, textAlign: "center", font: `700 22px "${FONT.mono}"`,
                    color }}>{tag}</div>
    </div>
  );

export type Os = "Windows" | "macOS" | "Linux";
export const OS: Record<Os, { color: string; cpu: string; native: string }> = {
  // the first instruction of a call, in each system's own machine language: Windows x64 passes the
  // first argument in rcx, Linux x64 in rdi, Apple silicon (ARM64) in x0
  Windows: { color: C.blue, cpu: "x86-64", native: "mov rcx, …" },
  macOS: { color: C.text, cpu: "ARM64", native: "ldr x0, …" },
  Linux: { color: C.amber, cpu: "x86-64", native: "mov rdi, …" },
};

/** A JVM built for one system: a box with the system's name and processor. */
export const Jvm: React.FC<{ os: Os; x: number; y: number; scale?: number; glow?: number }> = ({ os, x, y, scale = 1, glow = 0 }) => {
  const { color, cpu } = OS[os];
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 300, transform: `scale(${scale})`, transformOrigin: "50% 50%",
                  borderRadius: 28, background: C.surface, border: `4px solid ${color}`, padding: "20px 0 22px", textAlign: "center",
                  boxShadow: `0 24px 50px rgba(0,0,0,.55), 0 0 ${40 * glow}px ${color}` }}>
      <div style={{ font: `800 58px "${FONT.display}"`, color: C.text, letterSpacing: -1 }}>JVM</div>
      <div style={{ font: `800 34px "${FONT.ui}"`, color, marginTop: 4 }}>{os}</div>
      <div style={{ font: `700 24px "${FONT.mono}"`, color: C.muted, marginTop: 6 }}>{cpu}</div>
    </div>
  );
};

/** A slide-in from `dx` px to the side, done `len` frames after `at` (a plain function of the frame). */
export function slide(frame: number, at: number, dx: number, len = 10): { opacity: number; transform: string } {
  const p = interpolate(frame, [at, at + len], [0, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  return { opacity: Math.min(1, p * 1.6), transform: `translateX(${(1 - p) * dx}px)` };
}

/** Headline text. */
export const Big: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> =
  ({ children, size = 120, color = C.text, style }) => (
    <div style={{ font: `800 ${size}px/1.0 "${FONT.display}"`, letterSpacing: -3, color, ...style }}>{children}</div>
  );

/** A filled label. */
export const Pill: React.FC<{ children: React.ReactNode; color: string; size?: number; style?: React.CSSProperties }> =
  ({ children, color, size = 30, style }) => (
    <span style={{ font: `800 ${size}px "${FONT.ui}"`, color: "#0a0d12", background: color, borderRadius: 999,
                   padding: `${size * 0.3}px ${size * 0.7}px`, whiteSpace: "nowrap", ...style }}>{children}</span>
  );

const JAVA_KEYWORDS = new Set(["public", "class", "static", "final", "void", "int", "byte", "short", "long", "double", "float", "char",
  "boolean", "for", "while", "do", "if", "else", "switch", "case", "default", "break", "continue", "new", "return", "true", "false", "null"]);
/** One line of Java in editor colours. */
export function paintJava(code: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*$|"[^"]*"|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b|\s+|.)/g;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(code))) {
    const tok = m[0];
    let color = C.text;
    if (tok.startsWith("//")) color = C.muted;
    else if (tok.startsWith('"')) color = C.green;
    else if (/^\d+$/.test(tok)) color = C.purple;
    else if (JAVA_KEYWORDS.has(tok)) color = C.pink;
    else if (/^[A-Z]/.test(tok)) color = C.blue;
    out.push(<span key={n++} style={{ color }}>{tok}</span>);
  }
  return out;
}

/** An editor or terminal window with a title bar. */
export const Window: React.FC<{ title: string; x: number; y: number; w: number; size?: number; children: React.ReactNode;
                                 style?: React.CSSProperties }> =
  ({ title, x, y, w, size = 27, children, style }) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  boxShadow: "0 30px 70px rgba(0,0,0,.6)", overflow: "hidden", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", background: C.raised, borderBottom: `2px solid ${C.border}` }}>
        {[C.red, C.amber, C.green].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
        <span style={{ marginLeft: 14, font: `700 24px "${FONT.mono}"`, color: C.muted }}>{title}</span>
      </div>
      <div style={{ padding: "16px 22px", font: `400 ${size}px/1.5 "${FONT.mono}"`, whiteSpace: "pre" }}>{children}</div>
    </div>
  );

export type TermLine = { t: string; at: number; color?: string; typed?: boolean };
/** A terminal: each line shows from frame `at` (a `typed` line, a command, is typed out three
 * characters a frame), and every line keeps its height from the start, so the window never grows. */
export const Term: React.FC<{ title: string; x: number; y: number; w: number; size?: number; lines: TermLine[];
                              style?: React.CSSProperties }> =
  ({ title, x, y, w, size = 30, lines, style }) => {
    const frame = useCurrentFrame();
    return (
      <Window title={title} x={x} y={y} w={w} size={size} style={style}>
        {lines.map((l, n) => {
          const shown = frame < l.at ? "" : l.typed ? l.t.slice(0, Math.floor((frame - l.at) * 3)) : l.t;
          const cmd = shown.startsWith("$ ");
          return (
            <div key={n} style={{ color: l.color ?? C.text }}>
              {cmd ? <><span style={{ color: C.green }}>$ </span>{shown.slice(2)}</> : shown || " "}
            </div>
          );
        })}
      </Window>
    );
  };
