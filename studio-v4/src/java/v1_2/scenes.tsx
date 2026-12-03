// The nine scenes of Java Under the Hood 1.2, "Your for loop doesn't exist"
// (content/java/1.2-no-loops/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every listing and byte is what JDK 17.0.18 wrote for
// samples/Loop.java and samples/Loops.java (javap -c, and the class file's own bytes).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Arrow, Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, ClassFile, Pill, Sfx, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };

const LOOP_SRC = ["for (int i = 0; i < 3; i++) {", "    sum += i;", "}"];

/** A circular arrow, turning while `spin` is on; red and crossed out once `broken` is past 0. */
const LoopSign: React.FC<{ x: number; y: number; size: number; spin: number; broken: number }> = ({ x, y, size, spin, broken }) => {
  const color = broken > 0 ? C.red : C.green;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: size, height: size }}>
      <svg width={size} height={size} viewBox="0 0 100 100" style={{ transform: `rotate(${spin}deg)` }}>
        <path d="M 50 12 A 38 38 0 1 1 15 35" fill="none" stroke={color} strokeWidth={10} strokeLinecap="round" />
        <polygon points="50,0 66,13 50,26" fill={color} />
      </svg>
      {broken > 0 && (
        <svg width={size} height={size} viewBox="0 0 100 100" style={{ position: "absolute", inset: 0 }}>
          <line x1={10} y1={10} x2={10 + 80 * broken} y2={10 + 80 * broken} stroke={C.red} strokeWidth={12} strokeLinecap="round" />
          <line x1={90} y1={10} x2={90 - 80 * broken} y2={10 + 80 * broken} stroke={C.red} strokeWidth={12} strokeLinecap="round" />
        </svg>
      )}
    </div>
  );
};

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const not = at(line, "not");
  // the guesses arrive while the question is still being asked, so the middle never sits empty
  const guesses: [string, number, number, number][] = [["A loop ✓", 8, 70, 880], ["Machine code", 20, 500, 930], ["A LOOP opcode", 32, 170, 1030]];
  const broken = ramp(frame, not, 6);
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={112} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`,
                                 transformOrigin: "0 50%" }}>
          What does a <span style={{ color: C.yellow }}>for loop</span> compile to?
        </Big>
      </div>
      <Window title="Loop.java" x={60} y={590} w={760} size={36} style={{ ...slide(frame, -4, -200, 10) }}>
        {LOOP_SRC.map((l, n) => <div key={n}>{paintJava(l)}</div>)}
      </Window>
      <LoopSign x={850} y={625} size={150} spin={frame < not ? frame * 9 : not * 9} broken={broken} />
      {guesses.map(([t, when, x, y]) => {
        const p = pop(frame, when);
        const wrong = frame >= not;
        return (
          <React.Fragment key={t}>
            {p > 0.01 && (
              <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p})`, opacity: wrong ? 0.45 : 1,
                            font: `800 42px "${FONT.ui}"`, color: C.text, background: C.raised, border: `3px solid ${wrong ? C.red : C.green}`,
                            borderRadius: "28px 28px 28px 6px", padding: "16px 26px", whiteSpace: "nowrap",
                            textDecoration: wrong ? `line-through ${C.red} 5px` : "none", boxShadow: "0 16px 36px rgba(0,0,0,.5)" }}>{t}</div>
            )}
            <Sfx at={when} name="pop" volume={0.7} />
          </React.Fragment>
        );
      })}
      <Stamp text="NOT A LOOP" color={C.red} at={not} x={540} y={980} rotate={-7} />
      <Sfx at={not} name="buzz" />
    </>
  );
};

// javap -c Loop, main from offset 4 to 16: the loop's part of the listing
const LISTING: [string, string][] = [["4", "iload_2"], ["5", "iconst_3"], ["6", "if_icmpge  19"], ["9", "iload_1"], ["10", "iload_2"],
  ["11", "iadd"], ["12", "istore_1"], ["13", "iinc  2, 1"], ["16", "goto  4"]];
const LIST_Y = 500, ROW = 50;
const rowY = (k: number) => LIST_Y + 64 + k * ROW + ROW / 2; // the centre of row k, on the stage

/** A curved arrow from (x, y1) out to the right and back to (x, y2), drawn as `progress` goes 0 → 1. */
const JumpBack: React.FC<{ x: number; y1: number; y2: number; out: number; progress: number; color: string }> =
  ({ x, y1, y2, out, progress, color }) => {
    if (progress <= 0) return null;
    const d = `M ${x} ${y1} C ${x + out} ${y1} ${x + out} ${y2} ${x + 30} ${y2}`;
    return (
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920, overflow: "visible" }}>
        <path d={d} fill="none" stroke={color} strokeWidth={8} strokeLinecap="round" pathLength={1}
              strokeDasharray="1 1" strokeDashoffset={1 - progress} />
        {progress > 0.95 && <polygon points={`${x + 4},${y2} ${x + 34},${y2 - 15} ${x + 34},${y2 + 15}`} fill={color} />}
      </svg>
    );
  };

export const Javap: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const javap = at(line, "javap"), gone = at(line, "gone"), compare = at(line, "compare"), goto = at(line, "goto"), jumps = at(line, "jumps");
  const jump = ramp(frame, jumps - 2, 12);
  return (
    <>
      <Window title="Loop.java" x={40} y={180} w={1000} size={32} style={{ ...slide(frame, -6, 0, 8) }}>
        {LOOP_SRC.map((l, n) => <div key={n}>{paintJava(l)}</div>)}
      </Window>
      <Arrow a={[300, 422]} b={[300, 494]} color={C.purple} progress={ramp(frame, 4, 8)} label="javac" />
      <div style={{ position: "absolute", left: 40, top: LIST_Y, width: 1000, height: 64 + LISTING.length * ROW + 22, borderRadius: 24,
                    background: "#0d1117", border: `3px solid ${C.border}`, boxShadow: "0 30px 70px rgba(0,0,0,.6)", overflow: "hidden",
                    ...slide(frame, 10, 0, 8) }}>
        <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", background: C.raised, borderBottom: `2px solid ${C.border}` }}>
          {[C.red, C.amber, C.green].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
          <span style={{ marginLeft: 14, font: `700 24px "${FONT.mono}"`, color: C.muted }}>javap -c Loop</span>
        </div>
        {LISTING.map(([pc, op], k) => {
          const hot = (op.startsWith("if_") && frame >= compare) || (op.startsWith("goto") && frame >= goto)
                    || (pc === "4" && jump >= 1);
          const color = op.startsWith("if_") ? C.amber : op.startsWith("goto") ? C.yellow : C.green;
          return (
            <div key={pc} style={{ position: "absolute", left: 0, top: 64 + k * ROW, height: ROW, width: 1000, boxSizing: "border-box",
                                   padding: "0 30px", display: "flex", alignItems: "center", font: `400 34px "${FONT.mono}"`,
                                   opacity: frame >= javap + k * 2 ? 1 : 0, color: hot ? color : C.text,
                                   background: hot ? `${color}22` : "transparent" }}>
              <span style={{ color: C.muted, whiteSpace: "pre" }}>{pc.padStart(3)}: </span>{op}
            </div>
          );
        })}
      </div>
      {frame >= compare - 2 && (
        <div style={{ position: "absolute", left: 700, top: rowY(2) - 30, transform: `scale(${pop(frame, compare - 2)})` }}>
          <Pill color={C.amber} size={30}>compare: i &lt; 3 ?</Pill>
        </div>
      )}
      <JumpBack x={430} y1={rowY(8)} y2={rowY(0)} out={260} progress={jump} color={C.yellow} />
      {frame >= goto - 2 && (
        <div style={{ position: "absolute", left: 720, top: rowY(8) - 30, transform: `scale(${pop(frame, goto - 2)})` }}>
          <Pill color={C.yellow} size={30}>jump back ↑</Pill>
        </div>
      )}
      {frame >= gone - 3 && (
        <Card x={60} y={1070} w={760} h={110} color={C.red} style={{ display: "flex", alignItems: "center", gap: 26, padding: "0 32px",
                                                                     transform: `scale(${pop(frame, gone - 3)})` }}>
          <span style={{ font: `700 40px "${FONT.mono}"`, color: C.muted }}>find:</span>
          <span style={{ font: `800 44px "${FONT.mono}"`, color: C.text }}>"loop"</span>
          <span style={{ font: `800 44px "${FONT.ui}"`, color: C.red, marginLeft: "auto" }}>0 results</span>
        </Card>
      )}
      <Sfx at={4} name="whoosh" volume={0.6} />
      {LISTING.map((_, k) => k % 3 === 0 && <Sfx key={k} at={javap + k * 2} name="tick" volume={0.6} />)}
      <Sfx at={gone - 3} name="buzz" volume={0.8} />
      <Sfx at={compare - 2} name="pop" />
      <Sfx at={goto - 2} name="pop" />
      <Sfx at={jumps - 2} name="whoosh" />
    </>
  );
};

/** One plate, seen from the side, centred on x. */
const Plate: React.FC<{ x: number; y: number; w?: number; color?: string; style?: React.CSSProperties }> =
  ({ x, y, w = 600, color = C.text, style }) => (
    <div style={{ position: "absolute", left: x - w / 2, top: y, width: w, height: 70, ...style }}>
      <svg width={w} height={70} viewBox={`0 0 ${w} 70`} style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        <path d={`M 8 22 Q ${w / 2} 74 ${w - 8} 22 L ${w - 40} 58 Q ${w / 2} 80 40 58 Z`} fill="#c9d3de" opacity={0.9} />
        <ellipse cx={w / 2} cy={22} rx={w / 2 - 6} ry={20} fill="#eef2f6" stroke={color} strokeWidth={4} />
        <ellipse cx={w / 2} cy={22} rx={w / 3} ry={11} fill="none" stroke="#b6c0cc" strokeWidth={3} />
      </svg>
    </div>
  );

export const Plates: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const stack = at(line, "stack"), put = at(line, "put"), top = at(line, "top"), take = at(line, "take"), off = at(line, "off");
  const BASE = 1110, GAP = 64, X = 420;
  // four plates drop in at the start; a fifth lands on "top", and is lifted away on "take ... off"
  const land = (when: number, k: number) => interpolate(frame, [when, when + 9], [BASE - 700, BASE - k * GAP], ease);
  const fifth = interpolate(frame, [put, top + 2], [600, BASE - 4 * GAP], ease);
  const lift = interpolate(frame, [take, off + 4], [0, 1], ease);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={84}>The JVM is a</Big>
        <div style={{ transform: `scale(${pop(frame, stack - 3)})`, transformOrigin: "0 50%", marginTop: 8 }}>
          <Big size={130} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>stack machine</Big>
        </div>
      </div>
      <div style={{ position: "absolute", left: 60, top: BASE + 62, width: 720, height: 26, borderRadius: 13, background: C.raised,
                    border: `3px solid ${C.border}` }} />
      {[0, 1, 2, 3].map((k) => <Plate key={k} x={X} y={land(k * 5, k)} />)}
      {frame >= put && (
        <Plate x={X + lift * 620} y={fifth - lift * 420} color={frame >= take ? C.amber : C.green}
               style={{ transform: `rotate(${lift * 14}deg)`, opacity: 1 - Math.max(0, lift - 0.7) / 0.3 }} />
      )}
      {frame >= put - 2 && (
        <div style={{ position: "absolute", left: 770, top: 780, transform: `scale(${pop(frame, put - 2)})` }}>
          <Pill color={C.green} size={46}>PUSH ↓</Pill>
        </div>
      )}
      {frame >= take - 2 && (
        <div style={{ position: "absolute", left: 770, top: 890, transform: `scale(${pop(frame, take - 2)})` }}>
          <Pill color={C.amber} size={46}>POP ↑</Pill>
        </div>
      )}
      {frame >= put - 4 && (
        <div style={{ position: "absolute", left: 60, top: 470, ...slide(frame, put - 4, -120, 8) }}>
          <Big size={72}>only the <span style={{ color: C.yellow }}>top</span> one</Big>
        </div>
      )}
      {[0, 1, 2, 3].map((k) => <Sfx key={k} at={k * 5 + 8} name="tick" />)}
      <Sfx at={stack - 3} name="hit" volume={0.6} />
      <Sfx at={top} name="pop" />
      <Sfx at={take} name="whoosh" />
    </>
  );
};

// the third pass of the loop: sum is 1 and i is 2 when sum += i runs, so the stack ends with 3
const STEPS: [string, string][] = [["iload_1", "load sum"], ["iload_2", "load i"], ["iadd", "add the top two"], ["istore_1", "store in sum"]];
const SLOT_X = [60, 350, 640], SLOT_W = 270;
const TRAY_X = 610, TRAY_W = 330, PLATE_H = 84;
const stackSpot = (k: number): [number, number] => [TRAY_X + TRAY_W / 2, 760 - k * (PLATE_H + 10)];
const MERGE: [number, number] = [TRAY_X + TRAY_W / 2, 470];

/** Where a value is at `frame` while it moves from `a` to `b` between `from` and `from + len`; `hop` arcs it upwards. */
function fly(frame: number, from: number, a: [number, number], b: [number, number], len = 10, hop = 120): [number, number] {
  const p = interpolate(frame, [from, from + len], [0, 1], ease);
  return [a[0] + (b[0] - a[0]) * p, a[1] + (b[1] - a[1]) * p - Math.sin(p * Math.PI) * hop];
}

const Value: React.FC<{ at: [number, number]; v: string; color: string; glow?: number; scale?: number }> =
  ({ at: [x, y], v, color, glow = 0, scale = 1 }) => (
    <div style={{ position: "absolute", left: x - 135, top: y - PLATE_H / 2, width: 270, height: PLATE_H, borderRadius: 18, background: color,
                  display: "flex", alignItems: "center", justifyContent: "center", font: `800 54px "${FONT.mono}"`, color: "#0a0d12",
                  transform: `scale(${scale})`, boxShadow: `0 14px 30px rgba(0,0,0,.5), 0 0 ${40 * glow}px ${color}` }}>{v}</div>
  );

/** The method's local variable slots, with the name and value each one holds. */
const SlotRow: React.FC<{ y: number; values: string[]; lit?: number[]; enter?: number }> = ({ y, values, lit = [], enter = -20 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {["args", "sum", "i"].map((name, n) => {
        const on = lit.includes(n);
        return (
          <Card key={n} x={SLOT_X[n]} y={y} w={SLOT_W} h={220} color={on ? C.yellow : C.border}
                style={{ textAlign: "center", ...slide(frame, enter + n * 3, 0, 8), boxShadow: on ? `0 0 40px ${C.yellow}66` : undefined }}>
            <div style={{ font: `700 28px "${FONT.mono}"`, color: C.muted, marginTop: 18 }}>slot {n}</div>
            <div style={{ font: `800 40px "${FONT.mono}"`, color: C.blue, marginTop: 4 }}>{name}</div>
            <div style={{ font: `800 64px "${FONT.mono}"`, color: C.text, marginTop: 6 }}>{values[n]}</div>
          </Card>
        );
      })}
    </>
  );
};

export const Iadd: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const four = at(line, "4"), load1 = at(line, "load"), load2 = at(line, "load", 2), iadd = at(line, "iadd"),
    takes = at(line, "takes"), pushes = at(line, "pushes"), store = at(line, "store");
  const SLOT_Y = 930;
  const slot = (n: number): [number, number] => [SLOT_X[n] + SLOT_W / 2, SLOT_Y + 150];
  const active = frame >= store ? 3 : frame >= iadd ? 2 : frame >= load2 ? 1 : frame >= load1 ? 0 : -1;
  const out = ramp(frame, takes, 12); // the two values leaving the stack for iadd
  const stored = frame >= store + 10;
  const glow = frame >= iadd && frame < takes ? 0.6 + 0.4 * Math.sin(frame / 3) : 0;
  const leave = (from: [number, number]): [number, number] => [from[0] + (MERGE[0] - from[0]) * out, from[1] + (MERGE[1] - from[1]) * out];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 185, display: "flex", alignItems: "center", gap: 30 }}>
        <span style={{ font: `800 84px "${FONT.mono}"`, color: C.text }}>{paintJava("sum += i;")}</span>
        {frame >= four - 3 && <span style={{ transform: `scale(${pop(frame, four - 3)})` }}><Pill color={C.purple} size={36}>= 4 instructions</Pill></span>}
      </div>
      {STEPS.map(([op, what], n) => {
        const on = active === n;
        return (
          <div key={op} style={{ position: "absolute", left: 60, top: 350 + n * 128, width: 500, height: 108, boxSizing: "border-box",
                                 borderRadius: 20, padding: "10px 24px", background: on ? `${C.yellow}22` : C.surface,
                                 border: `3px solid ${on ? C.yellow : C.border}`, opacity: frame >= n * 3 ? (active > n ? 0.6 : 1) : 0,
                                 transform: `translateX(${on ? 14 : 0}px)` }}>
            <div style={{ font: `800 46px "${FONT.mono}"`, color: on ? C.yellow : C.text }}>{on ? "▶ " : ""}{op}</div>
            <div style={{ font: `700 26px "${FONT.ui}"`, color: C.muted }}>{what}</div>
          </div>
        );
      })}
      <div style={{ position: "absolute", left: TRAY_X, top: 340, width: TRAY_W, textAlign: "center", font: `700 28px "${FONT.mono}"`,
                    color: C.muted }}>operand stack</div>
      <svg style={{ position: "absolute", left: TRAY_X - 20, top: 390, width: TRAY_W + 40, height: 440, overflow: "visible" }}>
        <path d={`M 6 0 V 430 H ${TRAY_W + 34} V 0`} fill="none" stroke={C.border} strokeWidth={8} strokeLinejoin="round" />
      </svg>
      {/* load sum: 1 from slot 1; load i: 2 from slot 2; iadd: both off the stack, 3 back on; store: 3 into slot 1 */}
      {frame >= load1 && out < 1 && <Value at={frame < takes ? fly(frame, load1, slot(1), stackSpot(0)) : leave(stackSpot(0))}
                                           v="1" color={C.blue} glow={glow} scale={1 - 0.4 * out} />}
      {frame >= load2 && out < 1 && <Value at={frame < takes ? fly(frame, load2, slot(2), stackSpot(1)) : leave(stackSpot(1))}
                                           v="2" color={C.blue} glow={glow} scale={1 - 0.4 * out} />}
      {frame >= takes + 10 && frame < pushes + 6 && (
        <div style={{ position: "absolute", left: TRAY_X, width: TRAY_W, top: MERGE[1] - 50, textAlign: "center", font: `800 64px "${FONT.mono}"`,
                      color: C.green, transform: `scale(${pop(frame, takes + 10)})`, opacity: 1 - ramp(frame, pushes, 6) }}>1 + 2</div>
      )}
      {frame >= pushes && !stored && (
        <Value at={frame < store ? fly(frame, pushes, MERGE, stackSpot(0), 10, 0) : fly(frame, store, stackSpot(0), slot(1))}
               v="3" color={C.green} glow={1 - ramp(frame, pushes + 4, 12)} />
      )}
      <div style={{ position: "absolute", left: 60, top: SLOT_Y - 50, font: `700 28px "${FONT.mono}"`, color: C.muted }}>local variables</div>
      <SlotRow y={SLOT_Y} values={["…", stored ? "3" : "1", "2"]} lit={stored ? [1] : active === 0 ? [1] : active === 1 ? [2] : []} />
      <Sfx at={four - 3} name="pop" volume={0.7} />
      <Sfx at={load1} name="pop" />
      <Sfx at={load2} name="pop" />
      <Sfx at={takes} name="whoosh" volume={0.6} />
      <Sfx at={pushes} name="hit" volume={0.6} />
      <Sfx at={store + 10} name="ding" volume={0.7} />
    </>
  );
};

export const Slots: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const gone = at(line, "gone"), slot1 = at(line, "slot"), slot2 = at(line, "slot", 2);
  const fall = ramp(frame, gone, 12);
  const lit = frame >= slot2 ? 2 : frame >= slot1 ? 1 : -1;
  const Y = 700;
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 200 }}>
        <Big size={100}>Variable names?</Big>
      </div>
      <Stamp text="GONE" color={C.red} at={gone} x={540} y={440} rotate={-6} />
      <div style={{ position: "absolute", left: 60, right: 140, top: 540, font: `700 34px/1.35 "${FONT.ui}"`, color: C.muted,
                    opacity: ramp(frame, gone + 8, 10) }}>
        Instructions only use slot numbers. Names are kept only if you compile with <span style={{ color: C.text, fontFamily: FONT.mono }}>javac -g</span>
      </div>
      {["args", "sum", "i"].map((name, n) => (
        <Card key={n} x={SLOT_X[n]} y={Y} w={SLOT_W} h={260} color={lit === n ? C.yellow : C.border}
              style={{ textAlign: "center", ...slide(frame, -20 + n * 3, 0, 8), boxShadow: lit === n ? `0 0 40px ${C.yellow}66` : undefined }}>
          <div style={{ font: `700 28px "${FONT.mono}"`, color: C.muted, marginTop: 18 }}>slot</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 80, font: `800 84px "${FONT.mono}"`, color: C.blue, opacity: 1 - fall,
                        transform: `translateY(${fall * 160}px) rotate(${fall * (n - 1) * 30}deg)` }}>{name}</div>
          <div style={{ position: "absolute", left: 0, right: 0, top: 70, font: `800 120px "${FONT.mono}"`, color: lit === n ? C.yellow : C.text,
                        opacity: ramp(frame, gone + 6, 8), transform: `scale(${0.6 + 0.4 * ramp(frame, gone + 6, 8)})` }}>{n}</div>
        </Card>
      ))}
      {(["iload_1", "iload_2"] as const).map((op, n) => {
        const when = n ? slot2 : slot1;
        return frame >= when - 2 ? (
          <div key={op} style={{ position: "absolute", left: SLOT_X[n + 1] + 20, top: Y + 290, transform: `scale(${pop(frame, when - 2)})` }}>
            <Pill color={C.yellow} size={34}>{op}</Pill>
          </div>
        ) : null;
      })}
      <Sfx at={gone} name="buzz" volume={0.7} />
      <Sfx at={slot1 - 2} name="pop" />
      <Sfx at={slot2 - 2} name="pop" />
    </>
  );
};

const FOR_SRC = ["int sum = 0;", "for (int i = 0; i < 3; i++) {", "    sum += i;", "}", "return sum;"];
const WHILE_SRC = ["int sum = 0;", "int i = 0;", "while (i < 3) {", "    sum += i;", "    i++;", "}", "return sum;"];
// the Code bytes of withFor() and withWhile() in Loops.class: the same 21 bytes
const BYTES = "03 3b 03 3c 1b 06 a2 00 0d 1a 1b 60 3b 84 01 01 a7 ff f4 1a ac".split(" ");

const HexCard: React.FC<{ x: number; title: string; typed: number; matched: number }> = ({ x, title, typed, matched }) => (
  <div style={{ position: "absolute", left: x, top: 700, width: 490, borderRadius: 22, background: "#0d1117", border: `3px solid ${matched >= BYTES.length ? C.green : C.border}`,
                boxShadow: "0 24px 50px rgba(0,0,0,.55)", padding: "14px 22px 18px", boxSizing: "border-box" }}>
    <div style={{ font: `700 24px "${FONT.mono}"`, color: C.muted, marginBottom: 6 }}>{title}</div>
    {[0, 1, 2].map((r) => (
      <div key={r} style={{ font: `400 34px/1.45 "${FONT.mono}"`, whiteSpace: "pre" }}>
        {BYTES.slice(r * 7, r * 7 + 7).map((b, k) => {
          const n = r * 7 + k;
          return <span key={k} style={{ opacity: n < typed ? 1 : 0, color: n < matched ? C.green : C.text, fontWeight: n < matched ? 700 : 400 }}>{b} </span>;
        })}
      </div>
    ))}
  </div>
);

export const Twist: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const whileAt = at(line, "while"), same = at(line, "same"), byte = at(line, "byte", 2);
  const typed = Math.floor(interpolate(frame, [whileAt + 14, whileAt + 35], [0, BYTES.length], clamp));
  const matched = Math.floor(interpolate(frame, [same, byte + 4], [0, BYTES.length], clamp));
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.pink} size={34}>THE TWIST</Pill>
      </div>
      <Window title="withFor()" x={40} y={270} w={490} size={24} style={{ ...slide(frame, -6, -200, 10) }}>
        {FOR_SRC.map((l, n) => <div key={n}>{paintJava(l)}</div>)}
      </Window>
      <Window title="withWhile()" x={550} y={270} w={490} size={24} style={{ ...slide(frame, whileAt - 4, 200, 10) }}>
        {WHILE_SRC.map((l, n) => <div key={n}>{paintJava(l)}</div>)}
      </Window>
      <Arrow a={[285, 552]} b={[285, 690]} color={C.purple} progress={ramp(frame, whileAt + 6, 8)} label="javac" />
      <Arrow a={[795, 625]} b={[795, 690]} color={C.purple} progress={ramp(frame, whileAt + 6, 8)} />
      <HexCard x={40} title="Loops.class · withFor" typed={typed} matched={matched} />
      <HexCard x={550} title="Loops.class · withWhile" typed={typed} matched={matched} />
      <Stamp text="SAME 21 BYTES" color={C.green} at={byte + 6} x={540} y={1080} rotate={-6} />
      <Sfx at={whileAt - 4} name="whoosh" volume={0.6} />
      {[0, 1, 2, 3].map((n) => <Sfx key={n} at={whileAt + 14 + n * 6} name="tick" volume={0.6} />)}
      {[0, 1, 2, 3, 4].map((n) => <Sfx key={`m${n}`} at={same + n * 9} name="tick" />)}
      <Sfx at={byte + 6} name="ding" />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const loop = at(line, "loop"), compare = at(line, "compare"), goto = at(line, "goto"), running = at(line, "running"),
    operand = at(line, "operand"), not = at(line, "not");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>THE INTERVIEW ANSWER</Pill>
      </div>
      <Card x={60} y={320} w={960} h={330} color={frame >= compare ? C.amber : C.border} style={{ padding: "30px 40px", ...slide(frame, loop - 6, -200, 8) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
          <span style={{ font: `800 60px "${FONT.display}"`, color: C.amber }}>①</span>
          <span style={{ font: `800 80px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>A loop is</span>
        </div>
        <div style={{ display: "flex", gap: 20, marginTop: 34, alignItems: "center" }}>
          {frame >= compare - 2 && <span style={{ transform: `scale(${pop(frame, compare - 2)})` }}><Pill color={C.amber} size={40}>a compare</Pill></span>}
          {frame >= goto - 2 && <span style={{ font: `800 50px "${FONT.display}"`, color: C.muted, transform: `scale(${pop(frame, goto - 2)})` }}>+</span>}
          {frame >= goto - 2 && <span style={{ transform: `scale(${pop(frame, goto)})` }}><Pill color={C.yellow} size={40}>a goto</Pill></span>}
        </div>
      </Card>
      <Card x={60} y={700} w={960} h={330} color={frame >= operand ? C.green : C.border} style={{ padding: "30px 40px", ...slide(frame, running - 4, -200, 8) }}>
        <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
          <span style={{ font: `800 60px "${FONT.display}"`, color: C.green }}>②</span>
          <span style={{ font: `800 80px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>It runs on</span>
        </div>
        <div style={{ display: "flex", gap: 24, marginTop: 34, alignItems: "center" }}>
          {frame >= operand - 2 && <span style={{ transform: `scale(${pop(frame, operand - 2)})` }}><Pill color={C.green} size={40}>an operand stack ✓</Pill></span>}
          {frame >= not - 2 && (
            <span style={{ transform: `scale(${pop(frame, not - 2)})`, font: `800 44px "${FONT.ui}"`, color: C.red,
                           textDecoration: `line-through ${C.red} 5px` }}>registers</span>
          )}
        </div>
      </Card>
      <Sfx at={loop - 6} name="whoosh" volume={0.6} />
      <Sfx at={compare - 2} name="pop" />
      <Sfx at={goto} name="pop" />
      <Sfx at={operand - 2} name="pop" />
      <Sfx at={not - 2} name="buzz" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const replace = at(line, "replace"), own = at(line, "own");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 1.3</Big>
      </div>
      <div style={{ position: "absolute", left: 60, top: 340, ...slide(frame, replace - 6, -120, 8) }}>
        <Big size={70}>Can you replace</Big>
        <div style={{ font: `800 74px "${FONT.mono}"`, color: C.yellow, margin: "10px 0" }}>java.lang.String</div>
        <Big size={70}>with your own?</Big>
      </div>
      <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, replace, -200, 10) }}>
        <ClassFile x={160} y={680} name="String.class" tag="the JDK's" color={C.green} />
      </div>
      {frame >= own - 4 && (
        <>
          <div style={{ position: "absolute", left: 488, top: 780, font: `800 70px "${FONT.display}"`, color: C.muted,
                        transform: `scale(${pop(frame, own - 4)})` }}>vs</div>
          <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, own - 4, 200, 10) }}>
            <ClassFile x={690} y={680} name="String.class" tag="yours" color={C.red} />
          </div>
        </>
      )}
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 1.3
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={replace} name="whoosh" volume={0.6} />
      <Sfx at={own - 4} name="hit" volume={0.5} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const slot = at(line, "slot"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "the first parameter", C.blue, slot - 2], ["B", "this", C.purple, slot + 6]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 140 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <Big size={78} style={{ marginTop: 34 }}>In a non-static method, <span style={{ color: C.yellow }}>slot 0</span> holds…</Big>
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={560 + n * 230} w={960} h={190} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 40px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 110, height: 110, borderRadius: 55, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 64px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 ${n ? 96 : 64}px "${n ? FONT.mono : FONT.display}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1050, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "24px 30px" }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 44px "${FONT.ui}"`, color: C.text }}>
            Comment A or B
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      <Sfx at={slot - 2} name="pop" />
      <Sfx at={slot + 6} name="pop" />
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
