// The ten scenes of Java Under the Hood 1.4, "Primitives live on the stack. Half wrong."
// (content/java/1.4-half-wrong/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every terminal line is what JDK 17.0.18 printed for
// samples/Race.java and lesson-01/samples/Deep.java.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Arrow, Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };

const STACK = C.green, HEAP = C.amber;

/** A labelled area of memory: the stack or the heap. */
const Region: React.FC<{ x: number; y: number; w: number; h: number; title: string; color: string; lit?: number;
                         style?: React.CSSProperties; children?: React.ReactNode }> =
  ({ x, y, w, h, title, color, lit = 0, style, children }) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h, boxSizing: "border-box", borderRadius: 30,
                  border: `4px dashed ${lit > 0 ? color : C.border}`, background: `${color}${lit > 0 ? "14" : "08"}`,
                  boxShadow: lit > 0 ? `0 0 ${50 * lit}px ${color}55` : "none", ...style }}>
      <div style={{ position: "absolute", left: 26, top: 18, font: `800 34px "${FONT.mono}"`, letterSpacing: 3, color }}>{title}</div>
      {children}
    </div>
  );

/** A value in memory: a name, and what it holds. */
const Cell: React.FC<{ name: string; value: string; color: string; style?: React.CSSProperties }> = ({ name, value, color, style }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 20, borderRadius: 16, background: C.raised,
                border: `3px solid ${color}`, padding: "12px 22px", font: `800 38px "${FONT.mono}"`, ...style }}>
    <span style={{ color: C.text }}>{name}</span>
    <span style={{ color }}>{value}</span>
  </div>
);

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const stack = at(line, "stack"), half = at(line, "half");
  // two ints in flight from frame 0: one lands in the stack, one inside an object on the heap
  const a = interpolate(frame, [0, 14], [0, 1], ease), b = interpolate(frame, [8, 24], [0, 1], ease);
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={108} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`,
                                 transformOrigin: "0 50%" }}>
          Where do <span style={{ color: C.yellow }}>primitives</span> live?
        </Big>
      </div>
      <Region x={60} y={600} w={450} h={520} title="STACK" color={STACK} lit={frame >= stack ? 1 : 0} />
      <Region x={570} y={600} w={450} h={520} title="HEAP" color={HEAP} lit={frame >= half ? 0.5 + 0.5 * Math.sin(frame / 3) : 0} />
      <div style={{ position: "absolute", left: 100 + (1 - a) * 330, top: 700 + (1 - a) * -200, opacity: a, width: 370 }}>
        <Cell name="int count" value="0" color={STACK} />
      </div>
      <div style={{ position: "absolute", left: 610 - (1 - b) * 180, top: 700 + (1 - b) * -200, opacity: b, width: 370 }}>
        <Card x={0} y={0} w={370} h={230} color={HEAP} style={{ padding: "60px 18px 0" }}>
          <div style={{ position: "absolute", left: 24, top: 12, font: `700 26px "${FONT.mono}"`, color: C.muted }}>a Point object</div>
          <Cell name="int x" value="0" color={HEAP} />
        </Card>
      </div>
      {frame >= stack && (
        <div style={{ position: "absolute", left: 230, top: 990, transform: `scale(${pop(frame, stack)})` }}>
          <Big size={110} color={STACK}>✓</Big>
        </div>
      )}
      {frame >= half && (
        <div style={{ position: "absolute", left: 750, top: 990, transform: `scale(${pop(frame, half)})` }}>
          <Big size={110} color={C.red}>?!</Big>
        </div>
      )}
      <Stamp text="HALF WRONG" color={C.red} at={half} x={540} y={880} rotate={-7} />
      <Sfx at={8} name="pop" volume={0.6} />
      <Sfx at={18} name="pop" volume={0.6} />
      <Sfx at={stack} name="ding" volume={0.5} />
      <Sfx at={half} name="buzz" />
    </>
  );
};

/** A stack frame: the method's name and its local variables. */
const Frame: React.FC<{ x: number; y: number; w: number; method: string; cells: [string, string][]; color?: string; style?: React.CSSProperties }> =
  ({ x, y, w, method, cells, color = STACK, style }) => (
    <Card x={x} y={y} w={w} color={color} style={{ padding: "16px 20px 20px", ...style }}>
      <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted, marginBottom: 12 }}>frame: {method}</div>
      {cells.map(([n, v]) => <Cell key={n} name={n} value={v} color={color} style={{ marginTop: 10 }} />)}
    </Card>
  );

const TICK = ["void tick() {", "    int count = 0;", "    count++;", "}"];

export const Local: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const inside = at(line, "inside"), frameAt = at(line, "frame"), tru = at(line, "true");
  return (
    <>
      <Window title="Tick.java" x={40} y={190} w={1000} size={38} style={{ ...slide(frame, -6, 0, 8) }}>
        {TICK.map((l, n) => <div key={n} style={{ background: n === 1 && frame >= inside ? `${STACK}22` : "transparent" }}>{paintJava(l)}</div>)}
      </Window>
      <Region x={60} y={560} w={960} h={600} title="THE THREAD'S STACK" color={STACK} lit={frame >= frameAt ? 1 : 0}>
        <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, frameAt - 6, 0, 8) }}>
          {/* tick() was called by main(), so its frame sits on top */}
          <Frame x={40} y={90} w={560} method="tick()" cells={[["count", frame >= frameAt + 14 ? "1" : "0"]]} />
          <Frame x={40} y={330} w={560} method="main()" cells={[]} color={C.border} style={{ opacity: 0.6 }} />
        </div>
      </Region>
      <Arrow a={[620, 345]} b={[560, 700]} color={STACK} progress={ramp(frame, frameAt - 4, 10)} />
      <Stamp text="TRUE ✓" color={STACK} at={tru} x={830} y={1000} rotate={-7} />
      <Sfx at={frameAt - 6} name="whoosh" volume={0.6} />
      <Sfx at={frameAt + 14} name="tick" />
      <Sfx at={tru} name="ding" volume={0.7} />
    </>
  );
};

const POINT = ["class Point {", "    int x;", "}", "", "Point p = new Point();"];

export const Field: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const object = at(line, "object"), lives = at(line, "lives"), heap = at(line, "heap");
  return (
    <>
      <Window title="Point.java" x={40} y={190} w={1000} size={36} style={{ ...slide(frame, -6, 0, 8) }}>
        {POINT.map((l, n) => <div key={n} style={{ background: n === 1 && frame >= object ? `${HEAP}22` : "transparent" }}>{paintJava(l) || " "}</div>)}
      </Window>
      <Region x={60} y={640} w={400} h={520} title="STACK" color={STACK} lit={0.5}>
        <Frame x={24} y={90} w={350} method="main()" cells={[["p", "●"]]} />
      </Region>
      <Region x={500} y={640} w={520} h={520} title="HEAP" color={HEAP} lit={frame >= heap ? 1 : 0}>
        <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, object - 4, 160, 10) }}>
          <Card x={40} y={150} w={440} color={HEAP} style={{ padding: "18px 22px 24px" }}>
            <div style={{ font: `700 28px "${FONT.mono}"`, color: C.muted, marginBottom: 12 }}>Point object</div>
            <Cell name="int x" value="0" color={HEAP} style={{ boxShadow: frame >= lives ? `0 0 30px ${HEAP}` : "none" }} />
          </Card>
        </div>
      </Region>
      <Arrow a={[400, 875]} b={[535, 875]} color={C.text} progress={ramp(frame, object + 6, 8)} />
      {frame >= heap && (
        <div style={{ position: "absolute", left: 560, top: 1000, transform: `scale(${pop(frame, heap)})` }}>
          <Pill color={HEAP} size={36}>an int, on the heap</Pill>
        </div>
      )}
      <Sfx at={object - 4} name="whoosh" volume={0.6} />
      <Sfx at={heap} name="pop" />
    </>
  );
};

export const Rule: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const type = at(line, "type"), where = at(line, "where"), declare = at(line, "declare");
  const rows: [string, string, string][] = [["int count;  (in a method)", "stack frame", STACK], ["int x;  (in a class)", "inside its object, heap", HEAP]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 200 }}>
        <Big size={96}>Not the <span style={{ textDecoration: frame >= type + 6 ? `line-through ${C.red} 10px` : "none" }}>type</span>.</Big>
        <div style={{ opacity: ramp(frame, where - 4, 8), marginTop: 16 }}>
          <Big size={96} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>Where you declare it.</Big>
        </div>
      </div>
      {rows.map(([code, place, color], n) => (
        <Card key={code} x={60} y={600 + n * 230} w={960} h={190} color={frame >= declare ? color : C.border}
              style={{ padding: "26px 34px", ...slide(frame, where + n * 6, n ? 200 : -200, 10) }}>
          <div style={{ font: `700 40px "${FONT.mono}"` }}>{paintJava(code)}</div>
          <div style={{ font: `800 46px "${FONT.ui}"`, color, marginTop: 16 }}>→ {place}</div>
        </Card>
      ))}
      <Sfx at={type + 6} name="buzz" volume={0.6} />
      <Sfx at={where - 4} name="whoosh" volume={0.6} />
      <Sfx at={declare} name="ding" volume={0.6} />
    </>
  );
};

/** A notepad: a thread's own stack. */
const Notepad: React.FC<{ x: number; y: number; name: string; color: string; lines: number; style?: React.CSSProperties }> =
  ({ x, y, name, color, lines, style }) => (
    <div style={{ position: "absolute", left: x, top: y, width: 280, height: 330, ...style }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: 18, background: "#f4efe0", boxShadow: "0 20px 40px rgba(0,0,0,.5)" }} />
      <div style={{ position: "absolute", left: 0, right: 0, top: 0, height: 52, borderRadius: "18px 18px 0 0", background: color,
                    display: "flex", alignItems: "center", justifyContent: "center", font: `800 30px "${FONT.ui}"`, color: "#0a0d12" }}>{name}</div>
      {Array.from({ length: 5 }, (_, n) => (
        <div key={n} style={{ position: "absolute", left: 24, right: 24, top: 90 + n * 46, height: 3, background: "#cfc6ad" }} />
      ))}
      {Array.from({ length: lines }, (_, n) => (
        <div key={`w${n}`} style={{ position: "absolute", left: 30, top: 70 + n * 46, font: `700 26px "${FONT.mono}"`, color: "#3a3428" }}>
          {["int i = 3", "int sum = 1", "String s ●", "int n = 7"][n % 4]}
        </div>
      ))}
    </div>
  );

export const NotepadScene: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const own = at(line, "own"), notepad = at(line, "notepad"), heap = at(line, "heap"), shares = at(line, "shares");
  const threads: [string, string][] = [["Thread A", C.green], ["Thread B", C.blue], ["Thread C", C.purple]];
  const writing = Math.floor(interpolate(frame, [notepad, notepad + 24], [1, 4], clamp));
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE AN OFFICE</Pill>
      </div>
      {threads.map(([name, color], n) => (
        <Notepad key={name} x={60 + n * 330} y={280} name={name} color={color} lines={frame >= notepad ? writing : 1}
                 style={{ ...slide(frame, own - 8 + n * 4, 0, 8), transform: `${slide(frame, own - 8 + n * 4, 0, 8).transform} rotate(${(n - 1) * 3}deg)` }} />
      ))}
      <div style={{ position: "absolute", left: 60, top: 640, font: `800 44px "${FONT.ui}"`, color: STACK, opacity: ramp(frame, notepad, 8) }}>
        a stack each: private
      </div>
      <div style={{ position: "absolute", left: 60, top: 740, width: 960, height: 400, borderRadius: 26, background: "#eef2f6",
                    border: `10px solid #9aa5b4`, boxShadow: `0 30px 60px rgba(0,0,0,.6), 0 0 ${frame >= shares ? 50 : 0}px ${HEAP}`,
                    ...slide(frame, heap - 6, 0, 10) }}>
        <div style={{ position: "absolute", left: 30, top: 20, font: `800 40px "${FONT.ui}"`, color: "#3a3428" }}>The heap: one whiteboard</div>
        {[["Point { x = 4 }", 40, 110], ["int[] { 7, 1, 9 }", 520, 140], ["Order { total = 30 }", 120, 230]].map(([t, x, y]) => (
          <div key={t as string} style={{ position: "absolute", left: x as number, top: y as number, font: `700 34px "${FONT.mono}"`,
                                          color: "#1f4fa3", opacity: ramp(frame, heap + 4, 8) }}>{t}</div>
        ))}
      </div>
      {threads.map(([name, color], n) => (
        <Arrow key={name} a={[200 + n * 330, 620]} b={[260 + n * 260, 760]} color={color} progress={ramp(frame, shares + n * 3, 8)} />
      ))}
      {[0, 1, 2].map((n) => <Sfx key={n} at={own - 8 + n * 4} name="pop" volume={0.6} />)}
      <Sfx at={heap - 6} name="whoosh" volume={0.6} />
      <Sfx at={shares} name="ding" volume={0.6} />
    </>
  );
};

/** A counter that runs up to `to` between frames `from` and `from + len`. */
function count(frame: number, from: number, to: number, len = 24): string {
  return Math.round(interpolate(frame, [from, from + len], [0, to], ease)).toLocaleString("en-US");
}

export const Race: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const local = at(line, "local"), exactly = at(line, "exactly"), shared = at(line, "shared"), short = at(line, "short"),
    different = at(line, "different");
  const counters: [string, string, number, number, string][] = [
    ["A · local", count(frame, local, 1_000_000), local, exactly, STACK],
    ["B · local", count(frame, local + 3, 1_000_000), local + 3, exactly, STACK],
  ];
  return (
    <>
      <Term title="java Race" x={40} y={180} w={1000} size={28} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java Race", at: 0, typed: true },
        { t: "A local: 1000000", at: local - 2, color: STACK },
        { t: "B local: 1000000", at: local + 2, color: STACK },
        { t: "shared field: 1422447", at: shared, color: C.red },
        { t: "$ java Race", at: different - 14, typed: true },
        { t: "shared field: 1931206", at: different - 4, color: C.red },
        { t: "$ java Race", at: different + 4, typed: true },
        { t: "shared field: 1033902", at: different + 12, color: C.red },
      ]} />
      {counters.map(([name, value, when, done, color], n) => (
        <Card key={name} x={60 + n * 490} y={720} w={470} h={170} color={frame >= done ? color : C.border}
              style={{ padding: "18px 26px", ...slide(frame, when - 6, n ? 200 : -200, 8) }}>
          <div style={{ font: `700 28px "${FONT.mono}"`, color: C.muted }}>{name}</div>
          <div style={{ font: `800 62px "${FONT.mono}"`, color: frame >= done ? color : C.text, marginTop: 8 }}>{value}{frame >= done ? " ✓" : ""}</div>
        </Card>
      ))}
      <Card x={60} y={920} w={960} h={200} color={frame >= short ? C.red : C.border}
            style={{ padding: "18px 26px", ...slide(frame, shared - 6, 0, 8) }}>
        <div style={{ font: `700 28px "${FONT.mono}"`, color: C.muted }}>shared field, on the heap</div>
        <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 8 }}>
          <span style={{ font: `800 72px "${FONT.mono}"`, color: frame >= short ? C.red : C.text }}>{count(frame, shared, 1_422_447)}</span>
          {frame >= short && <span style={{ font: `800 44px "${FONT.mono}"`, color: C.muted, textDecoration: `line-through ${C.red} 4px`,
                                            transform: `scale(${pop(frame, short)})` }}>2,000,000</span>}
        </div>
      </Card>
      <Sfx at={local - 2} name="tick" />
      <Sfx at={exactly} name="ding" volume={0.6} />
      <Sfx at={short} name="buzz" />
      <Sfx at={different - 4} name="tick" />
      <Sfx at={different + 12} name="tick" />
    </>
  );
};

export const Overflow: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const small = at(line, "small"), endless = at(line, "endless"), dies = at(line, "dies"), calls = at(line, "calls");
  const depth = Math.round(interpolate(frame, [endless, calls], [1, 28_611], { ...clamp, easing: (x) => x * x }));
  const boom = frame >= calls;
  const shown = Math.min(9, 1 + Math.floor(interpolate(frame, [endless, calls], [0, 9], clamp)));
  return (
    <>
      <Window title="Deep.java" x={40} y={180} w={1000} size={32} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("static void dive() {")}</div>
        <div>{paintJava("    depth++;")}</div>
        <div style={{ background: frame >= endless ? `${C.red}22` : "transparent" }}>{paintJava("    dive();   // calls itself, forever")}</div>
        <div>{"}"}</div>
      </Window>
      <Region x={60} y={520} w={560} h={640} title="STACK" color={boom ? C.red : STACK} lit={1}>
        {Array.from({ length: shown }, (_, n) => (
          <div key={n} style={{ position: "absolute", left: 24, right: 24, bottom: 20 + n * 62, height: 52, borderRadius: 12, background: C.raised,
                                border: `3px solid ${boom ? C.red : STACK}`, display: "flex", alignItems: "center", padding: "0 18px",
                                font: `700 28px "${FONT.mono}"`, color: C.text }}>frame: dive()</div>
        ))}
      </Region>
      <div style={{ position: "absolute", left: 660, top: 600, width: 380, opacity: ramp(frame, endless - 4, 6) }}>
        <div style={{ font: `700 30px "${FONT.mono}"`, color: C.muted }}>depth</div>
        <div style={{ font: `800 84px "${FONT.mono}"`, color: boom ? C.red : C.text }}>{depth.toLocaleString("en-US")}</div>
      </div>
      {frame >= small - 2 && frame < endless && (
        <div style={{ position: "absolute", left: 660, top: 820, transform: `scale(${pop(frame, small - 2)})` }}>
          <Pill color={C.amber} size={34}>≈ 1 MB per thread</Pill>
        </div>
      )}
      {boom && (
        <div style={{ position: "absolute", left: 40, right: 40, top: 1040, textAlign: "center", transform: `scale(${pop(frame, calls)})` }}>
          <span style={{ display: "inline-block", font: `800 64px "${FONT.mono}"`, color: "#fff", background: C.red, borderRadius: 20, padding: "14px 30px",
                         boxShadow: `0 0 60px ${C.red}` }}>StackOverflowError</span>
        </div>
      )}
      {[0, 1, 2, 3, 4, 5].map((n) => <Sfx key={n} at={endless + n * Math.max(2, Math.floor((calls - endless) / 6))} name="tick" volume={0.5} />)}
      <Sfx at={calls} name="buzz" />
      <Sfx at={dies} name="whoosh" volume={0.4} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const local = at(line, "local"), frameAt = at(line, "frame"), objects = at(line, "objects"), field = at(line, "field"), heap = at(line, "heap");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "Local variables", "primitives and references → the stack frame", STACK, local, frameAt],
    ["②", "Objects + their fields", "primitive fields too → the heap", HEAP, objects, heap]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>THE INTERVIEW ANSWER</Pill>
      </div>
      {rows.map(([num, title, text, color, when, lit], n) => (
        <Card key={num} x={60} y={320 + n * 400} w={960} h={330} color={frame >= lit ? color : C.border}
              style={{ padding: "32px 40px", ...slide(frame, when - 6, -200, 8) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
            <span style={{ font: `800 60px "${FONT.display}"`, color }}>{num}</span>
            <span style={{ font: `800 74px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>{title}</span>
          </div>
          <div style={{ font: `700 44px/1.25 "${FONT.ui}"`, color: frame >= lit ? color : C.muted, marginTop: 24 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={local - 6} name="whoosh" volume={0.6} />
      <Sfx at={frameAt} name="pop" />
      <Sfx at={objects - 6} name="whoosh" volume={0.6} />
      <Sfx at={field} name="pop" volume={0.6} />
      <Sfx at={heap} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const slow = at(line, "slow"), minute = at(line, "minute");
  const follow = pop(frame, 4);
  // 1.5's measurement: microseconds per call of one method, round by round (content/java/1.5-warm-up/samples/Warm.java)
  const bars = [30.1, 7.4, 7.2, 7.3, 7.3, 14.5, 11.9, 1.9, 2.0, 1.9, 2.0, 2.1];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 140 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 1.5</Big>
        <Big size={76} style={{ marginTop: 26 }}>Why is your Java service <span style={{ color: C.red }}>slow</span> for its first minute?</Big>
      </div>
      <div style={{ position: "absolute", left: 60, top: 640, width: 960, height: 420 }}>
        {bars.map((h, n) => {
          const grow = ramp(frame, slow - 10 + n * 2, 8);
          return (
            <div key={n} style={{ position: "absolute", left: n * 80, bottom: 40, width: 56, height: h * 11 * grow, borderRadius: 10,
                                  background: n === 0 ? C.red : n < 7 ? C.amber : C.green, opacity: 0.9 }} />
          );
        })}
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, font: `700 28px "${FONT.mono}"`, color: C.muted,
                      opacity: ramp(frame, minute - 4, 8) }}>one method, time per call, round by round →</div>
      </div>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 1.5
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={slow - 10} name="whoosh" volume={0.5} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const where = at(line, "where"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "The stack", STACK, where + 4], ["B", "The heap", HEAP, where + 12]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 34, borderRadius: 22, background: "#0d1117", border: `3px solid ${C.border}`, padding: "22px 30px",
                      font: `700 50px "${FONT.mono}"`, ...slide(frame, -6, 0, 8) }}>{paintJava("int[] nums = new int[3];")}</div>
        <Big size={70} style={{ marginTop: 30 }}>Inside a method: where do its <span style={{ color: C.yellow }}>3 ints</span> live?</Big>
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={620 + n * 220} w={960} h={180} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 40px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 110, height: 110, borderRadius: 55, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 64px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 84px "${FONT.display}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1080, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "24px 30px" }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 44px "${FONT.ui}"`, color: C.text }}>
            Comment A or B
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      <Sfx at={where + 4} name="pop" />
      <Sfx at={where + 12} name="pop" />
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
