// The ten scenes of Java Under the Hood 2.2, "What's Integer.MAX_VALUE + 1?"
// (content/java/2.2-overflow/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every output is what JDK 17.0.18 printed for
// samples/Overflow.java.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const MAX = 2_147_483_647;
const fmt = (n: number) => n.toLocaleString("en-US");

/** A big counter: the number, with a label above it. */
const Counter: React.FC<{ y: number; label: string; value: string; color: string; size?: number; style?: React.CSSProperties }> =
  ({ y, label, value, color, size = 104, style }) => (
    <Card x={60} y={y} w={960} h={size + 130} color={color} style={{ padding: "26px 40px", ...style }}>
      <div style={{ font: `700 30px "${FONT.mono}"`, color: C.muted }}>{label}</div>
      <div style={{ font: `800 ${size}px "${FONT.mono}"`, color, marginTop: 8, whiteSpace: "nowrap" }}>{value}</div>
    </Card>
  );

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const error = at(line, "error"), no = at(line, "no");
  // the counter climbs to the very top from frame 0 and stops there
  const n = Math.round(interpolate(frame, [0, 40], [MAX - 40, MAX], clamp));
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <div style={{ marginTop: 36, font: `800 80px "${FONT.mono}"`, color: C.text, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`,
                      transformOrigin: "0 50%" }}>
          Integer.<span style={{ color: C.yellow }}>MAX_VALUE</span>
          <div>+ 1 = <span style={{ color: C.red }}>?</span></div>
        </div>
      </div>
      <Counter y={620} label="int count" value={fmt(n)} color={n === MAX ? C.yellow : C.text} />
      {frame >= error - 2 && (
        <div style={{ position: "absolute", left: 60, top: 920, transform: `scale(${pop(frame, error - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={44}>ArithmeticException?</Pill>
        </div>
      )}
      <Stamp text="NO ERROR" color={C.red} at={no} x={600} y={1080} rotate={-7} />
      {[0, 8, 16, 24, 32, 40].map((f) => <Sfx key={f} at={f} name="tick" volume={0.4} />)}
      <Sfx at={error - 2} name="pop" />
      <Sfx at={no} name="buzz" />
    </>
  );
};

export const Wrap: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const minus = at(line, "minus"), wraps = at(line, "wraps"), word = at(line, "word");
  const flipped = frame >= minus - 2;
  return (
    <>
      <Term title="java Overflow" x={40} y={180} w={1000} size={32} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java Overflow", at: -100 },
        { t: "views     = 2147483647", at: 0 },
        { t: "views + 1 = -2147483648", at: minus - 4, color: C.red },
      ]} />
      <Counter y={480} label="views + 1" value={flipped ? fmt(-MAX - 1) : fmt(MAX)} color={flipped ? C.red : C.yellow}
               style={{ transform: `scale(${flipped ? 1 + 0.05 * (1 - ramp(frame, minus - 2, 8)) : 1})` }} />
      {frame >= wraps - 2 && (
        <div style={{ position: "absolute", left: 60, top: 790, transform: `scale(${pop(frame, wraps - 2)})`, transformOrigin: "0 50%" }}>
          <Big size={84}>It <span style={{ color: C.red }}>wraps around</span></Big>
        </div>
      )}
      {frame >= word - 2 && (
        <div style={{ position: "absolute", left: 60, top: 930, display: "flex", gap: 20, transform: `scale(${pop(frame, word - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.muted} size={40}>no exception</Pill>
          <Pill color={C.muted} size={40}>no warning</Pill>
        </div>
      )}
      <Sfx at={minus - 2} name="hit" />
      <Sfx at={wraps - 2} name="whoosh" volume={0.6} />
      <Sfx at={word - 2} name="pop" />
    </>
  );
};

export const Video: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const passed = at(line, "passed"), views = at(line, "views"), luckily = at(line, "luckily"), bit = at(line, "64");
  // the count climbs to the int limit and the + says it went past (no made-up figure beyond it)
  const n = Math.round(interpolate(frame, [0, views], [2_000_000_000, MAX], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 }));
  return (
    <>
      {/* a plain video player (no platform's look): a frame, a play button and a view count */}
      <div style={{ position: "absolute", left: 60, top: 190, width: 960, height: 540, borderRadius: 28, overflow: "hidden",
                    background: "linear-gradient(135deg, #2a1f4a, #4a1f3a 50%, #4a2f1f)", border: `3px solid ${C.border}`, ...slide(frame, -6, 0, 8) }}>
        <div style={{ position: "absolute", left: 420, top: 210, width: 120, height: 120, borderRadius: 60, background: "rgba(255,255,255,.9)" }}>
          <svg width={120} height={120} viewBox="0 0 120 120"><polygon points="48,36 88,60 48,84" fill="#1a1a1a" /></svg>
        </div>
        <div style={{ position: "absolute", left: 30, bottom: 26, font: `800 40px "${FONT.ui}"`, color: "#fff" }}>a music video · 2014</div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 760, font: `800 84px "${FONT.mono}"`, color: frame >= passed ? C.yellow : C.text }}>
        {fmt(n)}{frame >= passed ? "+" : ""} <span style={{ font: `700 40px "${FONT.ui}"`, color: C.muted }}>views</span>
      </div>
      {frame >= passed && (
        <div style={{ position: "absolute", left: 60, top: 880, transform: `scale(${pop(frame, passed)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={38}>past 2,147,483,647: more than an int holds</Pill>
        </div>
      )}
      {frame >= luckily - 2 && (
        <Card x={60} y={990} w={960} h={170} color={C.green} style={{ padding: "22px 34px", transform: `scale(${pop(frame, luckily - 2)})` }}>
          <div style={{ font: `700 30px "${FONT.ui}"`, color: C.green }}>the counter was already 64-bit{frame >= bit ? " ✓" : ""}</div>
          <div style={{ font: `800 46px "${FONT.mono}"`, color: C.text, marginTop: 10 }}>max 9,223,372,036,854,775,807</div>
        </Card>
      )}
      <Sfx at={passed} name="pop" />
      <Sfx at={luckily - 2} name="ding" volume={0.6} />
    </>
  );
};

// a wheel of int values, read clockwise from 0 at the top: the positives on the right, the negatives on the left
const CX = 540, CY = 800, R = 300;
const point = (turn: number, r: number): [number, number] => [CX + Math.sin(turn * Math.PI * 2) * r, CY - Math.cos(turn * Math.PI * 2) * r];

export const Wheel: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const step = at(line, "step"), top = at(line, "top"), bottom = at(line, "bottom");
  // a dot walks down the right side from 0 to MAX_VALUE, then one step crosses to MIN_VALUE
  const walk = interpolate(frame, [0, top], [0.02, 0.495], { ...clamp, easing: (x) => 1 - (1 - x) ** 2 });
  const jump = interpolate(frame, [bottom - 6, bottom + 4], [0.495, 0.505], clamp);
  const turn = frame < bottom - 6 ? walk : jump;
  const [dx, dy] = point(turn, R);
  const crossed = turn > 0.5;
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>THE WHEEL FROM 2.1, FOR AN INT</Pill>
      </div>
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <path d={`M ${CX} ${CY - R} A ${R} ${R} 0 0 1 ${CX} ${CY + R}`} fill="none" stroke={C.green} strokeWidth={40} opacity={0.8} />
        <path d={`M ${CX} ${CY + R} A ${R} ${R} 0 0 1 ${CX} ${CY - R}`} fill="none" stroke={C.red} strokeWidth={40} opacity={0.8} />
        <circle cx={dx} cy={dy} r={crossed ? 34 : 28} fill={crossed ? C.red : C.yellow} stroke="#0a0d12" strokeWidth={6} />
      </svg>
      {([[0, "0", C.yellow, 0], [0.41, "MAX_VALUE", C.green, top - 6], [0.59, "MIN_VALUE", C.red, bottom - 4]] as const).map(([t, label, color, when]) => {
        const [x, y] = point(t, R + 120);
        return (
          <div key={label} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${frame >= when ? pop(frame, when) : 0})`,
                                    font: `800 46px "${FONT.mono}"`, color }}>{label}</div>
        );
      })}
      <div style={{ position: "absolute", left: CX - 220, top: CY - 70, width: 440, textAlign: "center" }}>
        <div style={{ font: `800 60px "${FONT.mono}"`, color: crossed ? C.red : C.text }}>{crossed ? fmt(-MAX - 1) : fmt(Math.round(walk / 0.495 * MAX))}</div>
        <div style={{ font: `700 30px "${FONT.ui}"`, color: C.muted, marginTop: 8 }}>{crossed ? "one step later" : "counting up"}</div>
      </div>
      <Sfx at={step} name="tick" />
      <Sfx at={bottom - 2} name="hit" volume={0.7} />
    </>
  );
};

const SEARCH = ["int low = 1_500_000_000;", "int high = 2_000_000_000;", "int mid = (low + high) / 2;"];

export const Search: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const nine = at(line, "nine"), low = at(line, "low"), negative = at(line, "negative"), huge = at(line, "huge");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, display: "flex", gap: 16 }}>
        <Pill color={C.red} size={34}>A REAL JDK BUG</Pill>
        {frame >= nine - 2 && <span style={{ transform: `scale(${pop(frame, nine - 2)})` }}><Pill color={C.amber} size={34}>9 YEARS · FIXED 2006</Pill></span>}
      </div>
      <Window title="binary search, the midpoint" x={40} y={280} w={1000} size={36} style={{ ...slide(frame, -6, 0, 8) }}>
        {SEARCH.map((l, n) => <div key={n} style={{ background: n === 2 && frame >= low ? `${C.red}22` : "transparent" }}>{paintJava(l)}</div>)}
      </Window>
      <Term title="java Overflow" x={40} y={620} w={1000} size={34} style={{ ...slide(frame, low - 6, 0, 8) }} lines={[
        { t: "(low + high) / 2 = -397483648", at: negative - 4, color: C.red },
      ]} />
      {frame >= negative - 2 && (
        <div style={{ position: "absolute", left: 60, top: 820, transform: `scale(${pop(frame, negative - 2)})`, transformOrigin: "0 50%" }}>
          <Big size={84} color={C.red}>a negative index</Big>
        </div>
      )}
      {frame >= huge - 2 && (
        <div style={{ position: "absolute", left: 60, top: 950, transform: `scale(${pop(frame, huge - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.muted} size={38}>low + high = 3.5 billion: past MAX_VALUE</Pill>
        </div>
      )}
      <Sfx at={nine - 2} name="pop" />
      <Sfx at={negative - 4} name="buzz" />
      <Sfx at={huge - 2} name="pop" volume={0.6} />
    </>
  );
};

export const Fix: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const fix = at(line, "fix"), over = at(line, "over");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.green} size={34}>THE FIX</Pill>
      </div>
      <Window title="the midpoint, without the overflow" x={40} y={280} w={1000} size={36} style={{ ...slide(frame, fix - 4, 0, 8) }}>
        <div style={{ textDecoration: `line-through ${C.red} 4px`, opacity: 0.5 }}>{paintJava("int mid = (low + high) / 2;")}</div>
        <div style={{ background: `${C.green}22` }}>{paintJava("int mid = low + (high - low) / 2;")}</div>
        <div style={{ color: C.muted }}>{"// or: (low + high) >>> 1"}</div>
      </Window>
      <Term title="java Overflow" x={40} y={560} w={1000} size={32} style={{ ...slide(frame, over - 10, 0, 8) }} lines={[
        { t: "low + (high - low) / 2 = 1750000000", at: over - 6, color: C.green },
        { t: "(low + high) >>> 1     = 1750000000", at: over, color: C.green },
      ]} />
      <Stamp text="FIXED ✓" color={C.green} at={over + 6} x={700} y={950} rotate={-6} />
      <Sfx at={fix - 4} name="whoosh" volume={0.6} />
      <Sfx at={over - 6} name="pop" />
      <Sfx at={over + 6} name="ding" volume={0.7} />
    </>
  );
};

export const Trap: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const overflows = at(line, "overflows"), multiplication = at(line, "multiplication"), int = at(line, "int"), becomes = at(line, "becomes");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>THE TRAP</Pill>
      </div>
      <Window title="Overflow.java" x={40} y={280} w={1000} size={36} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("long x = 1000 * 1000 * 1000 * 10;")}</div>
      </Window>
      <Term title="java Overflow" x={40} y={450} w={1000} size={34} style={{ ...slide(frame, overflows - 8, 0, 8) }} lines={[
        { t: "x = 1410065408", at: overflows - 4, color: C.red },
        { t: "1000L * 1000 * 1000 * 10 = 10000000000", at: becomes, color: C.green },
      ]} />
      {frame >= multiplication - 2 && (
        <div style={{ position: "absolute", left: 60, top: 700, width: 960, ...slide(frame, multiplication - 2, -120, 8) }}>
          <div style={{ display: "flex", alignItems: "center", gap: 20, font: `800 46px "${FONT.ui}"` }}>
            <Pill color={C.red} size={40}>int × int × int × int</Pill>
            <span style={{ color: C.muted }}>→</span>
            <span style={{ color: frame >= int ? C.red : C.text }}>overflows</span>
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 20, font: `800 46px "${FONT.ui}"`, marginTop: 30, opacity: ramp(frame, becomes - 4, 8) }}>
            <span style={{ color: C.muted }}>→ only then</span>
            <Pill color={C.blue} size={40}>long</Pill>
          </div>
          <div style={{ marginTop: 40, font: `800 50px "${FONT.ui}"`, color: C.green, opacity: ramp(frame, becomes + 6, 8) }}>
            Fix: make the first number a long, 1000L
          </div>
        </div>
      )}
      <Sfx at={overflows - 4} name="buzz" />
      <Sfx at={multiplication - 2} name="pop" />
      <Sfx at={becomes} name="ding" volume={0.6} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const max = at(line, "max"), min = at(line, "min"), error = at(line, "error"), exact = at(line, "math.addexact");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "MAX_VALUE + 1", "== MIN_VALUE, silently", C.red, max, min],
    ["②", "Math.addExact", "throws ArithmeticException: integer overflow", C.green, error - 4, exact]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>THE INTERVIEW ANSWER</Pill>
      </div>
      {rows.map(([num, title, text, color, when, lit], n) => (
        <Card key={num} x={60} y={320 + n * 380} w={960} h={320} color={frame >= lit ? color : C.border}
              style={{ padding: "32px 40px", ...slide(frame, when - 6, -200, 8) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
            <span style={{ font: `800 60px "${FONT.display}"`, color }}>{num}</span>
            <span style={{ font: `800 66px "${FONT.mono}"`, color: C.text }}>{title}</span>
          </div>
          <div style={{ font: `700 44px/1.25 "${FONT.ui}"`, color: frame >= lit ? color : C.muted, marginTop: 24 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={max - 6} name="whoosh" volume={0.6} />
      <Sfx at={min} name="pop" />
      <Sfx at={error - 10} name="whoosh" volume={0.6} />
      <Sfx at={exact} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const statement = at(line, "statement"), why = at(line, "why");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 2.3</Big>
        <Big size={76} style={{ marginTop: 26 }}>This one line doesn't compile. <span style={{ color: C.yellow }}>Why?</span></Big>
      </div>
      <Window title="Promote.java" x={40} y={640} w={1000} size={50} style={{ ...slide(frame, statement - 8, 0, 8) }}>
        <div>{paintJava("byte b = 10;")}</div>
        <div style={{ textDecoration: frame >= why ? `underline wavy ${C.red} 4px` : "none", textUnderlineOffset: 12 }}>{paintJava("b = b + 1;")}</div>
      </Window>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 2.3
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={why} name="buzz" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const ret = at(line, "return"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "2147483648", C.blue, ret - 2], ["B", "-2147483648", C.purple, ret + 4], ["C", "an exception", C.amber, ret + 10]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 34, borderRadius: 22, background: "#0d1117", border: `3px solid ${C.border}`, padding: "22px 30px",
                      font: `700 46px "${FONT.mono}"`, ...slide(frame, -6, 0, 8) }}>{paintJava("Math.abs(Integer.MIN_VALUE)")}</div>
        <Big size={80} style={{ marginTop: 30 }}>returns…</Big>
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={600 + n * 180} w={960} h={150} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 36px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 90, height: 90, borderRadius: 45, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 54px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 62px "${n < 2 ? FONT.mono : FONT.display}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1150, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "18px 30px" }}>
          <div style={{ width: 60, height: 60, borderRadius: 30, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 40px "${FONT.ui}"`, color: C.text }}>
            Comment A, B or C
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      {opts.map(([key, , , when]) => <Sfx key={key} at={when} name="pop" volume={0.7} />)}
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
