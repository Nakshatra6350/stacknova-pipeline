// The eleven scenes of Java Under the Hood 3.5, "main runs exactly once. So how does the loop inside it
// ever become machine code?" (content/java/3.5-osr/script.yaml). Each scene runs from its line's start
// until the next line starts and times its beats to its line's words. Every output is what JDK 17.0.18
// printed for samples/Hot.java (javap -c, -XX:+PrintCompilation and -XX:-UseOnStackReplacement) and
// samples/TenRounds.java.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };
const SLOW = C.blue, FAST = C.green;
const fmt = (n: number) => Math.round(n).toLocaleString("en-US");

const HOT = ["public static void main(String[] args) {", "    long sum = 0;", "    for (int i = 0; i < 1_000_000_000; i++) {",
  "        sum += i % 7;", "    }", "}"];

/** A loop arrow that keeps turning, `speed` degrees a frame. */
const Spinner: React.FC<{ x: number; y: number; size: number; color: string; speed?: number }> = ({ x, y, size, color, speed = 9 }) => {
  const frame = useCurrentFrame();
  const r = size / 2 - 12;
  return (
    <svg style={{ position: "absolute", left: x, top: y, width: size, height: size }}>
      <g transform={`rotate(${frame * speed} ${size / 2} ${size / 2})`}>
        <path d={`M ${size / 2} ${size / 2 - r} A ${r} ${r} 0 1 1 ${size / 2 - r * 0.87} ${size / 2 - r * 0.5}`} fill="none" stroke={color}
              strokeWidth={size / 14} strokeLinecap="round" />
        <polygon points={`0,${-size / 9} ${size / 6},0 0,${size / 9}`} fill={color} transform={`translate(${size / 2},${size / 2 - r})`} />
      </g>
    </svg>
  );
};

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const once = at(line, "once"), machine = at(line, "machine");
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={96} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`, transformOrigin: "0 50%" }}>
          <span style={{ fontFamily: FONT.mono, color: C.yellow }}>main</span> runs once. How does its loop get <span style={{ color: FAST }}>compiled?</span>
        </Big>
      </div>
      <Window title="Hot.java" x={40} y={580} w={1000} size={30} style={{ ...slide(frame, -4, 0, 8) }}>
        {HOT.map((l, n) => <div key={n} style={{ background: n >= 2 && n <= 4 ? `${SLOW}1f` : "transparent" }}>{paintJava(l)}</div>)}
      </Window>
      <Spinner x={880} y={890} size={130} color={SLOW} speed={14} />
      <div style={{ position: "absolute", left: 60, top: 960, font: `800 52px "${FONT.mono}"`, color: C.text }}>
        i = <span style={{ color: SLOW }}>{fmt(frame * 37_311)}</span>
      </div>
      {frame >= once && (
        <div style={{ position: "absolute", left: 60, top: 1060, transform: `scale(${pop(frame, once)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.yellow} size={40}>calls to main: 1</Pill>
        </div>
      )}
      {frame >= machine && (
        <div style={{ position: "absolute", left: 540, top: 1060, transform: `scale(${pop(frame, machine)})`, transformOrigin: "0 50%" }}>
          <Pill color={FAST} size={40}>→ machine code?</Pill>
        </div>
      )}
      <Sfx at={once} name="pop" />
      <Sfx at={machine} name="pop" />
    </>
  );
};

/** A method on a card: its call count and whether it runs interpreted or compiled. */
const MethodCard: React.FC<{ name: string; calls: string; compiled: boolean; y: number; style?: React.CSSProperties; callColor?: string }> =
  ({ name, calls, compiled, y, style, callColor = C.text }) => (
    <Card x={60} y={y} w={960} h={300} color={compiled ? FAST : SLOW} style={{ padding: "30px 40px", ...style }}>
      <div style={{ font: `800 64px "${FONT.mono}"`, color: C.text }}>{name}</div>
      <div style={{ display: "flex", alignItems: "baseline", gap: 24, marginTop: 30 }}>
        <span style={{ font: `700 40px "${FONT.ui}"`, color: C.muted }}>calls</span>
        <span style={{ font: `800 70px "${FONT.mono}"`, color: callColor }}>{calls}</span>
        <span style={{ marginLeft: "auto" }}><Pill color={compiled ? FAST : SLOW} size={36}>{compiled ? "compiled ✓" : "interpreted"}</Pill></span>
      </div>
    </Card>
  );

export const Normal: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const jit = at(line, "jit"), many = at(line, "many"), next = at(line, "next"), fast = at(line, "fast");
  const calls = interpolate(frame, [0, many + 6], [1, 10_000], { ...clamp, easing: (x) => x * x });
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={SLOW} size={34}>NORMALLY (LESSON 1.5)</Pill>
      </div>
      <MethodCard name="price()" calls={fmt(calls)} compiled={frame >= fast} y={320} style={{ ...slide(frame, -6, 0, 8) }} />
      {frame >= jit && (
        <div style={{ position: "absolute", left: 60, top: 680, transform: `scale(${pop(frame, jit)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={40}>hot → the JIT compiles it</Pill>
        </div>
      )}
      {frame >= next && (
        <div style={{ position: "absolute", left: 60, top: 800, display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(frame, next)})`,
                      transformOrigin: "0 50%" }}>
          <span style={{ font: `800 56px "${FONT.display}"`, color: C.text }}>the next call</span>
          <span style={{ font: `800 56px "${FONT.ui}"`, color: C.muted }}>→</span>
          <span style={{ font: `800 56px "${FONT.display}"`, color: FAST }}>fast version</span>
        </div>
      )}
      <Sfx at={jit} name="pop" volume={0.6} />
      <Sfx at={next} name="tick" />
      <Sfx at={fast} name="ding" volume={0.6} />
    </>
  );
};

export const Problem: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const main = at(line, "main"), billion = at(line, "billion-round"), slow = at(line, "slow"), forever = at(line, "forever");
  const rounds = interpolate(frame, [billion - 4, forever + 10], [0, 1_000_000_000], clamp);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.red} size={34}>BUT MAIN</Pill>
      </div>
      <MethodCard name="main()" calls="1" callColor={C.red} compiled={false} y={320} style={{ ...slide(frame, main - 6, 0, 8) }} />
      <div style={{ position: "absolute", left: 60, top: 700, display: "flex", alignItems: "center", gap: 30, opacity: ramp(frame, billion - 6, 6) }}>
        <Spinner x={0} y={0} size={120} color={SLOW} speed={12} />
        <div style={{ marginLeft: 150 }}>
          <div style={{ font: `700 36px "${FONT.ui}"`, color: C.muted }}>loop rounds</div>
          <div style={{ font: `800 74px "${FONT.mono}"`, color: C.text }}>{fmt(rounds)}</div>
        </div>
      </div>
      {frame >= slow && (
        <div style={{ position: "absolute", left: 60, top: 880, transform: `scale(${pop(frame, slow)})`, transformOrigin: "0 50%" }}>
          <Pill color={SLOW} size={40}>no next call → still interpreted</Pill>
        </div>
      )}
      <Stamp text="SLOW FOREVER?" color={C.red} at={forever} x={560} y={1110} rotate={-6} />
      <Sfx at={main - 6} name="whoosh" volume={0.6} />
      <Sfx at={forever} name="buzz" volume={0.6} />
    </>
  );
};

/** A runner on the track: a disc with a label. */
const Runner: React.FC<{ x: number; color: string; label: string; bob: number; above?: boolean }> = ({ x, color, label, bob, above = false }) => (
  <div style={{ position: "absolute", left: x - 60, top: 640 + bob, width: 120, textAlign: "center" }}>
    <div style={{ position: "absolute", left: -40, width: 200, top: above ? -100 : 136, font: `800 32px "${FONT.ui}"`, color, whiteSpace: "nowrap" }}>{label}</div>
    <div style={{ width: 120, height: 120, borderRadius: 60, background: color, boxShadow: `0 0 40px ${color}` }} />
  </div>
);

export const Relay: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const relay = at(line, "relay"), faster = at(line, "faster"), baton = at(line, "baton"), never = at(line, "never");
  // the slow runner jogs in from the left; the fast one starts running just before the handoff and
  // carries the baton off the screen at three times the speed
  const slowX = interpolate(frame, [relay - 8, baton], [120, 500], clamp) + Math.max(0, frame - baton) * 1.5;
  const fastX = frame < faster ? 560 : 560 + Math.max(0, frame - baton) * 12 + interpolate(frame, [faster, baton], [0, 20], clamp);
  const handed = frame >= baton;
  const batonX = handed ? fastX + 40 : slowX + 40;
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE A RELAY RACE</Pill>
        <Big size={70} style={{ marginTop: 30 }}>The baton changes hands. <span style={{ color: FAST }}>The race doesn't stop.</span></Big>
      </div>
      <div style={{ position: "absolute", left: 40, right: 40, top: 800, height: 8, borderRadius: 4, background: C.border }} />
      <div style={{ position: "absolute", left: 500, top: 600, width: 160, height: 220, borderRadius: 12, border: `4px dashed ${C.amber}`,
                    opacity: ramp(frame, faster - 6, 6) }} />
      <Runner x={slowX} color={SLOW} label="interpreter" bob={Math.sin(frame / 3) * 6} />
      {frame >= faster - 6 && <Runner x={fastX} color={FAST} label="compiled code" bob={Math.sin(frame / 2) * 6} above />}
      <div style={{ position: "absolute", left: batonX, top: 610, width: 60, height: 18, borderRadius: 9, background: C.yellow,
                    boxShadow: `0 0 20px ${C.yellow}` }} />
      {frame >= never && (
        <div style={{ position: "absolute", left: 60, top: 1000, transform: `scale(${pop(frame, never)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={42}>the baton = every local's value</Pill>
        </div>
      )}
      <Sfx at={relay - 8} name="whoosh" volume={0.6} />
      <Sfx at={baton} name="ding" volume={0.6} />
      <Sfx at={never} name="pop" />
    </>
  );
};

export const Count: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const counts = at(line, "counts"), hot = at(line, "hot"), compiles = at(line, "compiles"), right = at(line, "right");
  const jumps = interpolate(frame, [counts, hot], [0, 60_000], clamp);
  return (
    <>
      <Window title="javap -c Hot" x={40} y={190} w={1000} size={32} style={{ ...slide(frame, -6, 0, 8) }}>
        <div style={{ background: frame >= right ? `${FAST}2e` : "transparent", margin: "0 -22px", padding: "0 22px", color: C.yellow }}> 9: iload 5        // the loop's test</div>
        <div>11: ldc 1000000000</div>
        <div>13: if_icmpge 31</div>
        <div style={{ color: C.muted }}>    …  sum += i % 7</div>
        <div>25: iinc 5, 1</div>
        <div style={{ color: C.amber, background: frame >= counts ? `${C.amber}2e` : "transparent", margin: "0 -22px", padding: "0 22px" }}>28: goto 9         // jump back</div>
      </Window>
      <div style={{ position: "absolute", left: 60, top: 640, opacity: ramp(frame, counts - 4, 6) }}>
        <div style={{ font: `700 36px "${FONT.ui}"`, color: C.muted }}>jumps back</div>
        <div style={{ font: `800 96px "${FONT.mono}"`, color: frame >= hot ? C.red : C.amber }}>{fmt(jumps)}</div>
      </div>
      {frame >= hot && (
        <div style={{ position: "absolute", left: 640, top: 690, transform: `scale(${pop(frame, hot)}) rotate(-6deg)` }}>
          <Pill color={C.red} size={56}>HOT</Pill>
        </div>
      )}
      <Card x={60} y={880} w={960} h={200} color={FAST} style={{ padding: "26px 36px", transform: `scale(${frame >= compiles ? pop(frame, compiles) : 0})` }}>
        <div style={{ font: `800 50px "${FONT.mono}"`, color: FAST }}>compiled main @ 9</div>
        <div style={{ font: `700 38px "${FONT.ui}"`, color: frame >= right ? C.text : C.muted, marginTop: 12 }}>a version that starts right at the loop</div>
      </Card>
      <Sfx at={counts} name="tick" />
      <Sfx at={hot} name="hit" volume={0.6} />
      <Sfx at={compiles} name="pop" />
    </>
  );
};

/** A stack frame: its title, and local slots that hold `values` (or are empty). */
const Frame: React.FC<{ x: number; title: string; color: string; values: [string, string][] | null; dim?: boolean }> = ({ x, title, color, values, dim = false }) => (
  <div style={{ position: "absolute", left: x, top: 380, width: 440, opacity: dim ? 0.35 : 1 }}>
    <div style={{ font: `800 40px "${FONT.ui}"`, color, marginBottom: 18 }}>{title}</div>
    {["sum", "i"].map((name, n) => (
      <div key={name} style={{ height: 130, marginBottom: 18, borderRadius: 20, border: `4px solid ${color}`, background: C.surface, display: "flex",
                               alignItems: "center", padding: "0 26px", font: `800 46px "${FONT.mono}"`, color: C.text }}>
        <span style={{ color: C.muted, width: 110 }}>{name}</span>{values ? values[n][1] : ""}
      </div>
    ))}
  </div>
);

export const Handoff: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const copies = at(line, "copies"), sum = at(line, "sum"), compiled = at(line, "compiled"), carries = at(line, "carries");
  // an example moment: after 120,000 rounds, sum of i % 7 is 359,997
  const vals: [string, string][] = [["sum", "359,997"], ["i", "120,000"]];
  const fly = interpolate(frame, [sum, compiled + 4], [0, 1], ease);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>ON-STACK REPLACEMENT</Pill>
        <div style={{ font: `700 32px "${FONT.ui}"`, color: C.muted, marginTop: 16 }}>at a jump back · example values</div>
      </div>
      <Frame x={60} title="interpreter frame" color={SLOW} values={vals} dim={frame >= carries} />
      <Frame x={580} title="compiled frame" color={FAST} values={fly >= 1 ? (frame >= carries + 6 ? [["sum", "360,003"], ["i", "120,001"]] : vals) : null} />
      {frame >= copies && fly < 1 && vals.map(([name, v], n) => (
        <div key={name} style={{ position: "absolute", left: interpolate(fly, [0, 1], [196, 716]), top: 456 + n * 148 + Math.sin(fly * Math.PI) * -60,
                                 font: `800 46px "${FONT.mono}"`, color: C.yellow, textShadow: `0 0 20px ${C.yellow}` }}>{v}</div>
      ))}
      {frame >= carries && (
        <div style={{ position: "absolute", left: 60, top: 760, transform: `scale(${pop(frame, carries)})`, transformOrigin: "0 50%" }}>
          <Pill color={FAST} size={42}>carries on mid-loop, in machine code</Pill>
        </div>
      )}
      <Spinner x={880} y={880} size={110} color={frame >= carries ? FAST : SLOW} speed={frame >= carries ? 24 : 8} />
      <Sfx at={copies} name="whoosh" volume={0.6} />
      <Sfx at={compiled + 4} name="pop" />
      <Sfx at={carries} name="ding" volume={0.6} />
    </>
  );
};

export const Proof: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const means = at(line, "means"), osr = at(line, "on-stack"), nine = at(line, "9"), test = at(line, "test");
  return (
    <>
      <Term title="java -XX:+PrintCompilation Hot" x={40} y={190} w={1000} size={32} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java -XX:+PrintCompilation Hot", at: 0, typed: true },
        { t: "  91  66 %  3  Hot::main @ 9 (57 bytes)", at: means - 6, color: C.yellow },
        { t: "  94  68 %  4  Hot::main @ 9 (57 bytes)", at: osr, color: C.yellow },
        { t: "sum = 2999999997 in 2101 ms", at: test + 4, color: FAST },
      ]} />
      <div style={{ position: "absolute", left: 60, top: 560, display: "flex", flexDirection: "column", gap: 24, alignItems: "flex-start" }}>
        {frame >= means && <span style={{ transform: `scale(${pop(frame, means)})` }}><Pill color={C.amber} size={42}>% = On-Stack Replacement</Pill></span>}
        {frame >= nine && <span style={{ transform: `scale(${pop(frame, nine)})` }}><Pill color={C.yellow} size={42}>@ 9 = the loop's test</Pill></span>}
        {frame >= test + 2 && <span style={{ transform: `scale(${pop(frame, test + 2)})` }}><Pill color={FAST} size={42}>tier 3 (C1), then tier 4 (C2)</Pill></span>}
      </div>
      <Sfx at={means - 6} name="tick" />
      <Sfx at={means} name="pop" />
      <Sfx at={nine} name="pop" />
      <Sfx at={test + 2} name="ding" volume={0.6} />
    </>
  );
};

export const Slow: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const off = at(line, "off"), thirty = at(line, "30"), instead = at(line, "instead");
  const bar = (w: number, when: number) => w * ramp(frame, when, 14);
  return (
    <>
      <Term title="the same loop, OSR on and off" x={40} y={190} w={1000} size={30} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java Hot", at: -100 },
        { t: "sum = 2999999997 in 2219 ms", at: -100, color: FAST },
        { t: "$ java -XX:-UseOnStackReplacement Hot", at: off - 4, typed: true },
        { t: "sum = 2999999997 in 27648 ms", at: thirty - 2, color: C.red },
        { t: "sum = 2999999997 in 34139 ms", at: thirty + 6, color: C.red },
      ]} />
      <div style={{ position: "absolute", left: 60, top: 640 }}>
        {([["OSR on", 2.2, FAST, -6], ["OSR off", 30.9, C.red, instead - 4]] as const).map(([name, s, color, when]) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 24, marginBottom: 34 }}>
            <span style={{ width: 200, font: `800 40px "${FONT.ui}"`, color }}>{name}</span>
            <div style={{ width: bar((s / 31) * 600, when), minWidth: 8, height: 70, borderRadius: 12, background: color }} />
            <span style={{ font: `800 46px "${FONT.mono}"`, color: C.text, opacity: ramp(frame, when + 10, 6) }}>{name === "OSR on" ? "≈ 2 s" : "≈ 30 s"}</span>
          </div>
        ))}
      </div>
      <Stamp text="13× SLOWER" color={C.red} at={instead + 12} x={540} y={1060} rotate={-5} />
      <Sfx at={off - 4} name="tick" />
      <Sfx at={thirty - 2} name="buzz" volume={0.6} />
      <Sfx at={instead + 12} name="hit" volume={0.6} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const counts = at(line, "counts"), compiles = at(line, "compiles"), moves = at(line, "moves");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "Count the jumps back", "back-edges, not calls: main is only called once", C.amber, counts, compiles],
    ["②", "Compile, then move in", "a version that starts at the loop takes over the running frame", FAST, compiles, moves]];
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
            <span style={{ font: `800 62px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>{title}</span>
          </div>
          <div style={{ font: `700 42px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 22 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={counts - 6} name="whoosh" volume={0.6} />
      <Sfx at={compiles} name="pop" />
      <Sfx at={compiles - 6} name="whoosh" volume={0.6} />
      <Sfx at={moves} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const four = at(line, "four"), swap = at(line, "swap");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <div style={{ display: "flex", gap: 14 }}>
          {["3.1", "3.2", "3.3", "3.4", "3.5"].map((p, n) => (
            <span key={p} style={{ transform: `scale(${pop(frame, n * 3)})` }}><Pill color={C.green} size={28}>{p} ✓</Pill></span>
          ))}
        </div>
        <Big size={100} style={{ marginTop: 36, background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · LESSON 4</Big>
        <Big size={70} style={{ marginTop: 20 }}>Why you can't write <span style={{ color: C.yellow, fontFamily: FONT.mono }}>swap()</span> in Java</Big>
      </div>
      <Window title="Swap.java" x={40} y={640} w={1000} size={34} style={{ ...slide(frame, four - 6, 0, 8) }}>
        <div>{paintJava("static void swap(Account a, Account b) {")}</div>
        <div>{paintJava("    Account t = a; a = b; b = t;")}</div>
        <div>{paintJava("}")}</div>
      </Window>
      <Stamp text="CALLER UNCHANGED" color={C.red} at={swap + 4} x={560} y={960} rotate={-5} />
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 46px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for Lesson 4
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={swap + 4} name="hit" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const ten = at(line, "ten"), ever = at(line, "ever"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "yes, OSR-compiled", FAST, ever + 2], ["B", "no, never", C.red, ever + 8]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
      </div>
      <Window title="TenRounds.java" x={40} y={290} w={1000} size={36} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("public static void main(String[] args) {")}</div>
        <div style={{ background: frame >= ten ? `${C.yellow}26` : "transparent" }}>{paintJava("    for (int i = 0; i < 10; i++) { … }")}</div>
        <div>{paintJava("}")}</div>
      </Window>
      <div style={{ position: "absolute", left: 60, top: 560, font: `800 66px "${FONT.display}"`, color: C.text, opacity: ramp(frame, ever - 4, 6) }}>
        Ever compiled this way?
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={690 + n * 190} w={960} h={160} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 36px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 96, height: 96, borderRadius: 48, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 56px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 64px "${FONT.display}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1100, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "18px 30px" }}>
          <div style={{ width: 60, height: 60, borderRadius: 30, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 40px "${FONT.ui}"`, color: C.text }}>
            Comment A or B
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      {opts.map(([key, , , when]) => <Sfx key={key} at={when} name="pop" volume={0.7} />)}
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
