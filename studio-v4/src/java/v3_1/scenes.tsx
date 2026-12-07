// The eleven scenes of Java Under the Hood 3.1, "Why does this loop never end?"
// (content/java/3.1-endless-loop/script.yaml). Each scene runs from its line's start until the next
// line starts and times its beats to its line's words. Every output is what JDK 17.0.18 printed for
// samples/Endless.java, Steps.java and Quiz.java, and every bytecode line is javap -c of the loop.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };
/** What a byte holds after `n` increments from 0: it wraps from 127 to -128. */
const wrap = (n: number) => ((n + 128) % 256) - 128;
const LOOP = "for (byte b = 0; b < 200; b++)";

/** A number line from -128 to 200 with b's marker on it and the unreachable 200 at the right end. */
const Track: React.FC<{ b: number; y: number; lit200: boolean }> = ({ b, y, lit200 }) => {
  const X0 = 90, X1 = 880;
  const x = (v: number) => X0 + ((v + 128) / 328) * (X1 - X0);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: 220 }}>
      <div style={{ position: "absolute", left: X0, width: x(127) - X0, top: 90, height: 12, borderRadius: 6, background: BRAND }} />
      <div style={{ position: "absolute", left: x(127), width: X1 - x(127), top: 94, height: 4, borderTop: `4px dashed ${C.muted}` }} />
      {([[-128, C.red], [0, C.text], [127, C.green]] as const).map(([v, color]) => (
        <div key={v} style={{ position: "absolute", left: x(v), top: 120, transform: "translateX(-50%)", font: `800 40px "${FONT.mono}"`, color }}>{v}</div>
      ))}
      <div style={{ position: "absolute", left: x(200) - 70, top: 30, width: 140, height: 120, borderRadius: 20,
                    border: `5px dashed ${lit200 ? C.yellow : C.border}`, display: "flex", alignItems: "center", justifyContent: "center",
                    font: `800 48px "${FONT.mono}"`, color: lit200 ? C.yellow : C.muted }}>200</div>
      <div style={{ position: "absolute", left: x(b) - 26, top: 70, width: 52, height: 52, borderRadius: 26, background: b < 0 ? C.red : C.yellow,
                    boxShadow: `0 0 30px ${b < 0 ? C.red : C.yellow}` }} />
    </div>
  );
};

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const never = at(line, "never"), two = at(line, "200");
  // b counts from frame 0, six increments a frame, wrapping each time it passes 127
  const b = wrap(frame * 6);
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={104} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`, transformOrigin: "0 50%" }}>
          Why does this loop <span style={{ color: frame >= never ? C.red : C.text }}>never end?</span>
        </Big>
      </div>
      <Window title="Loop.java" x={40} y={560} w={1000} size={44} style={{ ...slide(frame, -4, 0, 8) }}>
        <div>{paintJava(LOOP)}</div>
      </Window>
      <div style={{ position: "absolute", left: 60, top: 760, font: `800 96px "${FONT.mono}"`, color: b < 0 ? C.red : C.text }}>b = {b}</div>
      <Track b={b} y={900} lit200={frame >= two - 2} />
      <Sfx at={never} name="buzz" volume={0.6} />
      <Sfx at={two - 2} name="pop" />
    </>
  );
};

export const Run: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const t127 = at(line, "127"), t128 = at(line, "128"), keeps = at(line, "keeps");
  return (
    <>
      <Term title="java Endless" x={40} y={190} w={1000} size={40} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java Endless", at: 0, typed: true },
        { t: "round 126: b = 125", at: t127 - 12 },
        { t: "round 127: b = 126", at: t127 - 6 },
        { t: "round 128: b = 127", at: t127, color: C.green },
        { t: "round 129: b = -128", at: t128, color: C.red },
        { t: "round 130: b = -127", at: t128 + 5, color: C.red },
        { t: "round 131: b = -126", at: t128 + 10, color: C.red },
        { t: "...", at: keeps - 6, color: C.muted },
        { t: "round 300: b = 43, still going", at: keeps, color: C.yellow },
      ]} />
      <Stamp text="NEVER STOPS" color={C.red} at={keeps + 8} x={560} y={1080} rotate={-6} />
      <Sfx at={t127} name="tick" />
      <Sfx at={t128} name="buzz" volume={0.6} />
      <Sfx at={keeps + 8} name="hit" volume={0.6} />
    </>
  );
};

export const Range: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const stops = at(line, "stops"), always = at(line, "always"), condition = at(line, "condition"), never = at(line, "never");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>WHAT A BYTE CAN HOLD</Pill>
        <Big size={96} style={{ marginTop: 30, opacity: ramp(frame, stops - 4, 8) }}>-128 <span style={{ color: C.muted }}>to</span> <span style={{ color: C.green }}>127</span></Big>
      </div>
      <Track b={interpolate(frame, [stops, always + 10], [0, 127], ease)} y={460} lit200={frame >= always} />
      {frame >= always && (
        <div style={{ position: "absolute", left: 60, top: 720, transform: `scale(${pop(frame, always)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.green} size={44}>every byte is below 200</Pill>
        </div>
      )}
      <div style={{ position: "absolute", left: 60, top: 860, display: "flex", alignItems: "center", gap: 36, ...slide(frame, condition - 6, -200, 8) }}>
        <span style={{ font: `800 80px "${FONT.mono}"`, color: C.text }}>b &lt; 200</span>
        <span style={{ font: `800 60px "${FONT.ui}"`, color: C.muted }}>→</span>
        <span style={{ font: `800 80px "${FONT.mono}"`, color: C.green }}>true</span>
      </div>
      <Stamp text="ALWAYS TRUE" color={C.green} at={never} x={560} y={1120} rotate={-6} />
      <Sfx at={stops} name="pop" volume={0.6} />
      <Sfx at={always} name="ding" volume={0.6} />
      <Sfx at={never} name="hit" volume={0.6} />
    </>
  );
};

/** One value in a box, with its type underneath. */
const Val: React.FC<{ v: string; type: string; color: string; when: number }> = ({ v, type, color, when }) => {
  const frame = useCurrentFrame();
  return (
    <div style={{ textAlign: "center", transform: `scale(${frame >= when ? pop(frame, when) : 0})` }}>
      <div style={{ minWidth: 200, padding: "18px 20px", borderRadius: 22, border: `4px solid ${color}`, background: C.surface,
                    font: `800 70px "${FONT.mono}"`, color }}>{v}</div>
      <div style={{ font: `700 30px "${FONT.mono}"`, color: C.muted, marginTop: 10 }}>{type}</div>
    </div>
  );
};

export const Javap: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const hides = at(line, "hides"), add = at(line, "add"), i2b = at(line, "i2b"), back = at(line, "back");
  const op = (t: string, when: number) => (
    <div style={{ font: `700 34px "${FONT.mono}"`, color: C.yellow, opacity: ramp(frame, when, 6), padding: "0 10px" }}>{t}</div>
  );
  return (
    <>
      <Window title="Loop.java" x={40} y={190} w={1000} size={40} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("for (byte b = 0; b < 200; ")}<span style={{ color: C.yellow, background: frame >= hides ? `${C.yellow}26` : "transparent" }}>b++</span>)</div>
      </Window>
      <Term title="javap -c Loop" x={40} y={370} w={1000} size={36} style={{ ...slide(frame, hides, 0, 8) }} lines={[
        { t: "$ javap -c Loop", at: hides + 2, typed: true },
        { t: "13: iload_0", at: add - 10, color: C.muted },
        { t: "14: iconst_1", at: add - 6, color: C.muted },
        { t: "15: iadd          // add one", at: add, color: C.text },
        { t: "16: i2b           // back to a byte", at: i2b, color: C.yellow },
        { t: "17: istore_0", at: i2b + 6, color: C.muted },
        { t: "18: goto 2", at: i2b + 10, color: C.muted },
      ]} />
      <div style={{ position: "absolute", left: 40, right: 140, top: 960, display: "flex", alignItems: "flex-start", justifyContent: "center" }}>
        <Val v="127" type="byte" color={C.green} when={back - 8} />
        <div style={{ marginTop: 34 }}>{op("+1 →", back - 4)}</div>
        <Val v="128" type="int" color={C.text} when={back - 2} />
        <div style={{ marginTop: 34 }}>{op("i2b →", back + 4)}</div>
        <Val v="-128" type="byte" color={C.red} when={back + 6} />
      </div>
      <Sfx at={hides} name="pop" volume={0.6} />
      <Sfx at={i2b} name="hit" volume={0.6} />
      <Sfx at={back + 6} name="buzz" volume={0.6} />
    </>
  );
};

/** A round dial with `labels` around it (fractions of a turn from the top, and an optional distance from
 * the centre) and a hand at `hand`. */
type Label = [number, string, string, number?];
const Dial: React.FC<{ cx: number; cy: number; r: number; labels: Label[]; hand: number; color: string; title: string;
                       halves?: boolean; handColor?: string }> =
  ({ cx, cy, r, labels, hand, color, title, halves = false, handColor = C.yellow }) => (
    <>
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        <circle cx={cx} cy={cy} r={r} fill={C.surface} stroke={color} strokeWidth={8} />
        {halves && <path d={`M ${cx} ${cy - r} A ${r} ${r} 0 0 1 ${cx} ${cy + r}`} fill="none" stroke={C.green} strokeWidth={10} />}
        {halves && <path d={`M ${cx} ${cy + r} A ${r} ${r} 0 0 1 ${cx} ${cy - r}`} fill="none" stroke={C.red} strokeWidth={10} />}
        {Array.from({ length: 12 }, (_, k) => {
          const a = (k / 12) * Math.PI * 2 - Math.PI / 2;
          return <line key={k} x1={cx + Math.cos(a) * (r - 26)} y1={cy + Math.sin(a) * (r - 26)} x2={cx + Math.cos(a) * (r - 10)}
                       y2={cy + Math.sin(a) * (r - 10)} stroke={C.border} strokeWidth={6} strokeLinecap="round" />;
        })}
        <line x1={cx} y1={cy} x2={cx + Math.cos(hand * Math.PI * 2 - Math.PI / 2) * (r - 60)} y2={cy + Math.sin(hand * Math.PI * 2 - Math.PI / 2) * (r - 60)}
              stroke={handColor} strokeWidth={12} strokeLinecap="round" />
        <circle cx={cx} cy={cy} r={16} fill={handColor} />
      </svg>
      {labels.map(([p, t, c, d = r - 66]) => {
        const a = p * Math.PI * 2 - Math.PI / 2;
        return (
          <div key={t} style={{ position: "absolute", left: cx + Math.cos(a) * d, top: cy + Math.sin(a) * d, transform: "translate(-50%, -50%)",
                                font: `800 ${t.length > 2 ? 34 : 42}px "${FONT.mono}"`, color: c }}>{t}</div>
        );
      })}
      <div style={{ position: "absolute", left: cx - r, width: r * 2, top: cy - r - 64, textAlign: "center", font: `800 38px "${FONT.ui}"`, color }}>{title}</div>
    </>
  );

export const Clock: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const past = at(line, "past"), never = at(line, "never"), one = at(line, "one"), b128 = at(line, "128");
  // the clock's hand goes from 12 to 1. The byte's counts round from 0 to 127 (the green half), then
  // takes one step more, over the bottom into -128 (the red half); that step is nudged a little wider
  // than 1/256 of a turn so it can be seen
  const clockHand = interpolate(frame, [past, past + 12], [0, 1 / 12], ease);
  const byteHand = frame < b128 - 2 ? interpolate(frame, [one - 6, b128 - 4], [0, 127 / 256], ease)
    : interpolate(frame, [b128 - 2, b128 + 2], [127 / 256, 0.506], clamp);
  const hours: Label[] = [[0, "12", C.text], [1 / 12, "1", C.yellow], [3 / 12, "3", C.muted], [6 / 12, "6", C.muted], [9 / 12, "9", C.muted]];
  // 127 and -128 sit side by side at the bottom, so their labels go outside the dial
  const bytes: Label[] = [[0, "0", C.text], [117 / 256, "127", C.green, 226], [139 / 256, "-128", C.red, 226], [232 / 256, "-1", C.red]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE A CLOCK</Pill>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...slide(frame, -6, -200, 8) }}>
        <Dial cx={270} cy={640} r={180} labels={hours} hand={clockHand} color={C.blue} title="clock" />
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, ...slide(frame, one - 10, 200, 8) }}>
        <Dial cx={720} cy={640} r={180} labels={bytes} hand={byteHand} color={C.purple} title="byte" halves
              handColor={byteHand > 0.5 ? C.red : C.yellow} />
      </div>
      <div style={{ position: "absolute", left: 50, width: 440, top: 910, textAlign: "center", font: `800 44px "${FONT.mono}"`, color: C.text,
                    opacity: ramp(frame, past + 6, 6) }}>12 + 1 → <span style={{ color: C.yellow }}>1</span></div>
      {frame >= never && (
        <div style={{ position: "absolute", left: 50, width: 440, top: 1000, textAlign: "center", transform: `scale(${pop(frame, never)})` }}>
          <Pill color={C.red} size={36}>never 13</Pill>
        </div>
      )}
      <div style={{ position: "absolute", left: 500, width: 440, top: 910, textAlign: "center", font: `800 44px "${FONT.mono}"`, color: C.text,
                    opacity: ramp(frame, b128 - 2, 6) }}>127 + 1 → <span style={{ color: C.red }}>-128</span></div>
      {frame >= b128 + 6 && (
        <div style={{ position: "absolute", left: 500, width: 440, top: 1000, textAlign: "center", transform: `scale(${pop(frame, b128 + 6)})` }}>
          <Pill color={C.red} size={36}>never 128</Pill>
        </div>
      )}
      <Sfx at={past} name="tick" />
      <Sfx at={never} name="pop" />
      <Sfx at={one - 10} name="whoosh" volume={0.6} />
      <Sfx at={b128} name="tick" />
      <Sfx at={b128 + 6} name="pop" />
    </>
  );
};

/** A number line of doubles from `lo` to `hi`, a flag at 1.0, and stones where d has landed. */
const Stones: React.FC<{ lo: number; hi: number; y: number; stones: [number, string, number][]; ticks: number[] }> = ({ lo, hi, y, stones, ticks }) => {
  const frame = useCurrentFrame();
  const X0 = 90, X1 = 930;
  const x = (v: number) => X0 + ((v - lo) / (hi - lo)) * (X1 - X0);
  return (
    <div style={{ position: "absolute", left: 0, top: y, width: 1080, height: 300 }}>
      <div style={{ position: "absolute", left: X0, width: X1 - X0, top: 150, height: 8, borderRadius: 4, background: C.border }} />
      {ticks.map((v) => (
        <div key={v} style={{ position: "absolute", left: x(v), top: 176, transform: "translateX(-50%)", font: `700 30px "${FONT.mono}"`, color: C.muted }}>{v.toFixed(1)}</div>
      ))}
      {/* the flag the loop waits for */}
      <div style={{ position: "absolute", left: x(1) - 3, top: 0, width: 6, height: 160, background: C.green }} />
      <div style={{ position: "absolute", left: x(1) + 3, top: 0, padding: "6px 14px", borderRadius: "0 12px 12px 0", background: C.green,
                    font: `800 30px "${FONT.mono}"`, color: "#0a0d12" }}>1.0</div>
      {stones.map(([v, label, when], n) => frame >= when && (
        <div key={n} style={{ position: "absolute", left: x(v), top: 126, transform: `translate(-50%, 0) scale(${pop(frame, when)})` }}>
          <div style={{ width: 48, height: 48, borderRadius: 24, background: v > 1 ? C.red : C.yellow, boxShadow: `0 0 26px ${v > 1 ? C.red : C.yellow}` }} />
          {label && <div style={{ position: "absolute", left: 24, top: n % 2 ? 110 : -64, transform: "translateX(-50%)", font: `800 30px "${FONT.mono}"`,
                                   color: v > 1 ? C.red : C.yellow, whiteSpace: "nowrap" }}>{label}</div>}
        </div>
      ))}
    </div>
  );
};

export const Double: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const decimals = at(line, "decimals"), add = at(line, "add"), until = at(line, "until"), never = at(line, "never");
  // d lands on 0.1, 0.2, ... one stone every five frames from "Add" on, up to 0.7
  const stones: [number, string, number][] = Array.from({ length: 7 }, (_, k) => [(k + 1) / 10, "", add + 4 + k * 5]);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.blue} size={34}>DECIMALS DO IT TOO</Pill>
      </div>
      <Window title="Steps.java" x={40} y={300} w={1000} size={36} style={{ ...slide(frame, decimals - 6, 0, 8) }}>
        <div>{paintJava("for (double d = 0.0; ")}<span style={{ background: frame >= until ? `${C.yellow}26` : "transparent" }}>{paintJava("d != 1.0")}</span>{paintJava("; d += 0.1)")}</div>
      </Window>
      <div style={{ position: "absolute", left: 60, top: 470, font: `700 38px "${FONT.ui}"`, color: C.muted, opacity: ramp(frame, until, 6) }}>
        stop when d is exactly <span style={{ color: C.green, fontFamily: FONT.mono }}>1.0</span>
      </div>
      <Stones lo={0} hi={1.2} y={560} stones={stones} ticks={[0, 0.5, 1]} />
      <Stamp text="IT NEVER IS" color={C.red} at={never} x={560} y={1060} rotate={-6} />
      {stones.map(([, , when], k) => <Sfx key={k} at={when} name="tick" volume={0.45} />)}
      <Sfx at={never} name="buzz" volume={0.6} />
    </>
  );
};

export const Steps: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const ten = at(line, "ten"), eleven = at(line, "eleven"), right = at(line, "right");
  // zoomed in on 1.0; the gap between 0.9999999999999999 and 1.0 (about 1e-16) is drawn far wider than it is
  const stones: [number, string, number][] = [[0.9, "0.8999999999999999", ten - 10], [0.985, "0.9999999999999999", ten + 6],
    [1.1, "1.0999999999999999", eleven + 2], [1.2, "", right]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.blue} size={34}>ZOOM IN ON 1.0</Pill>
      </div>
      <Stones lo={0.8} hi={1.25} y={280} stones={stones} ticks={[0.9, 1.1, 1.2]} />
      {frame >= ten + 14 && (
        <div style={{ position: "absolute", left: 300, top: 640, transform: `scale(${pop(frame, ten + 14)})` }}>
          <Pill color={C.red} size={40}>0.9999999999999999 ≠ 1.0</Pill>
        </div>
      )}
      <Term title="java Steps" x={40} y={760} w={1000} size={34} style={{ ...slide(frame, ten - 6, 0, 8) }} lines={[
        { t: "round 11: d = 0.9999999999999999", at: ten + 6, color: C.yellow },
        { t: "round 12: d = 1.0999999999999999", at: eleven + 2, color: C.red },
        { t: "round 13: d = 1.2", at: right, color: C.red },
        { t: "round 1000: d = 99.8999999999986", at: right + 10, color: C.red },
      ]} />
      <Sfx at={ten + 6} name="tick" />
      <Sfx at={ten + 14} name="buzz" volume={0.5} />
      <Sfx at={eleven + 2} name="whoosh" volume={0.6} />
      <Sfx at={right} name="tick" />
    </>
  );
};

export const Fix: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const even = at(line, "even"), eleven = at(line, "eleven"), fix = at(line, "fix"), int = at(line, "int");
  return (
    <>
      <Term title="java Steps" x={40} y={190} w={1000} size={36} style={{ ...slide(frame, even - 6, 0, 8) }} lines={[
        { t: "for (double d = 0.0; d < 1.0; d += 0.1)", at: even - 4, color: C.text },
        { t: "d < 1.0 ran 11 times", at: eleven, color: C.red },
      ]} />
      <div style={{ position: "absolute", left: 60, top: 440 }}>
        {frame >= fix - 2 && <span style={{ display: "inline-block", transform: `scale(${pop(frame, fix - 2)})` }}><Pill color={C.green} size={34}>THE FIX</Pill></span>}
      </div>
      <Window title="Fixed.java" x={40} y={540} w={1000} size={40} style={{ ...slide(frame, fix, 0, 8) }}>
        <div style={{ background: frame >= int ? `${C.green}22` : "transparent" }}>{paintJava("for (int i = 0; i < 10; i++) {")}</div>
        <div>{paintJava("    double d = i / 10.0;")}</div>
        <div>{paintJava("}")}</div>
      </Window>
      <div style={{ position: "absolute", left: 60, top: 860, font: `800 54px "${FONT.mono}"`, color: C.green, opacity: ramp(frame, int + 8, 6) }}>
        int counter ran 10 times ✓
      </div>
      <Sfx at={eleven} name="buzz" volume={0.5} />
      <Sfx at={fix - 2} name="pop" />
      <Sfx at={int + 8} name="ding" volume={0.7} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const byte = at(line, "byte"), never = at(line, "never"), double = at(line, "double"), over = at(line, "over");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "A byte can't reach 200", "b < 200 is always true, and b++ wraps from 127 to -128", C.red, byte, never],
    ["②", "A double can step over 1.0", "never stop a loop on == or != with doubles: count with an int", C.blue, double - 4, over]];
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
            <span style={{ font: `800 64px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>{title}</span>
          </div>
          <div style={{ font: `700 42px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 22 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={byte - 6} name="whoosh" volume={0.6} />
      <Sfx at={never} name="pop" />
      <Sfx at={double - 10} name="whoosh" volume={0.6} />
      <Sfx at={over} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const javac = at(line, "javac"), upside = at(line, "upside");
  const follow = pop(frame, 4);
  // the source line flips over to show what javac writes instead
  const flip = interpolate(frame, [upside - 4, upside + 10], [0, 180], ease);
  const back = flip > 90;
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <span style={{ display: "inline-block", transform: `scale(${pop(frame, 0)})` }}><Pill color={C.green} size={28}>3.1 ✓</Pill></span>
        <Big size={110} style={{ marginTop: 36, background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 3.2</Big>
        <Big size={70} style={{ marginTop: 20 }}>Why javac turns every <span style={{ color: C.yellow, fontFamily: FONT.mono }}>if</span> upside down</Big>
      </div>
      <div style={{ position: "absolute", left: 140, top: 700, width: 800, height: 220, perspective: 1200, ...slide(frame, javac - 6, 0, 8) }}>
        <div style={{ width: 800, height: 220, borderRadius: 28, border: `4px solid ${back ? C.amber : C.blue}`, background: "#0d1117",
                      display: "flex", alignItems: "center", justifyContent: "center", transform: `rotateX(${flip}deg)` }}>
          <div style={{ transform: back ? "rotateX(180deg)" : "none", font: `800 72px "${FONT.mono}"`, color: back ? C.amber : C.text }}>
            {back ? "if_icmple" : "if (x > 5)"}
          </div>
        </div>
      </div>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 3.2
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={upside - 4} name="whoosh" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const same = at(line, "same"), ever = at(line, "ever"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "ends after 128 rounds", C.blue, ever - 2], ["B", "never ends", C.purple, ever + 4],
    ["C", "compile error", C.amber, ever + 10]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 34, borderRadius: 22, background: "#0d1117", border: `3px solid ${C.border}`, padding: "22px 30px",
                      font: `700 46px/1.4 "${FONT.mono}"`, ...slide(frame, same - 6, 0, 8) }}>
          {paintJava("for (byte b = 0; ")}<span style={{ color: C.yellow }}>b &lt;= 127</span>{paintJava("; b++)")}
        </div>
        <Big size={80} style={{ marginTop: 30 }}>Does it ever end?</Big>
      </div>
      {opts.map(([key, name, color, when]) => (
        <Card key={key} x={60} y={640 + "ABC".indexOf(key) * 170} w={960} h={140} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 36px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 90, height: 90, borderRadius: 45, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 54px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 62px "${FONT.display}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1160, transform: `scale(${pop(frame, comment - 2)})`,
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
