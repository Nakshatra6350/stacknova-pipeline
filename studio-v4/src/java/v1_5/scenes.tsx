// The eleven scenes of Java Under the Hood 1.5, "Why is your Java service slow for its first minute?"
// (content/java/1.5-warm-up/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every number is what JDK 17.0.18 printed for
// samples/Warm.java: microseconds per call, rounds of 100 calls (plain, and with -Xint).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Arrow, Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);

// java Warm: us per call, rounds 1 to 12; and the same with -Xint (the JIT off)
const JIT = [30.1, 7.4, 7.2, 7.3, 7.3, 14.5, 11.9, 1.9, 2.0, 1.9, 2.0, 2.1];
const XINT = [39.6, 37.7, 34.8, 26.8, 36.9, 32.5, 29.9, 39.8, 34.3, 39.2, 36.8, 35.0];
const tierColor = (n: number) => (n === 0 ? C.red : n < 7 ? C.amber : C.green);
const round = (n: number, v: number) => `round ${String(n + 1).padStart(2)}: ${v.toFixed(1).padStart(5)} us per call`;

/** The rounds as bars: `shown` of them, coloured by who ran the code, scaled so 40 us is the full height. */
const Rounds: React.FC<{ x: number; y: number; w: number; h: number; data: number[]; shown: number; color?: (n: number) => string;
                         lit?: number[]; labels?: Record<number, string> }> =
  ({ x, y, w, h, data, shown, color = tierColor, lit = [], labels = {} }) => {
    const frame = useCurrentFrame();
    const step = w / data.length;
    return (
      <div style={{ position: "absolute", left: x, top: y, width: w, height: h }}>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: 3, background: C.border }} />
        {data.map((v, n) => {
          if (n >= shown) return null;
          const grow = Math.min(1, shown - n);
          const on = lit.includes(n);
          return (
            <React.Fragment key={n}>
              <div style={{ position: "absolute", left: n * step + step * 0.15, bottom: 3, width: step * 0.7, height: (h - 70) * (v / 40) * grow,
                            borderRadius: 10, background: color(n), opacity: lit.length && !on ? 0.45 : 0.95,
                            boxShadow: on ? `0 0 ${30 + 10 * Math.sin(frame / 4)}px ${color(n)}` : "none" }} />
              {labels[n] && (
                <div style={{ position: "absolute", left: n * step - 40, width: step + 80, bottom: (h - 70) * (v / 40) + 14, textAlign: "center",
                              font: `800 34px "${FONT.mono}"`, color: color(n) }}>{labels[n]}</div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    );
  };

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const because = at(line, "because"), machine = at(line, "machine");
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={100} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`,
                                 transformOrigin: "0 50%" }}>
          Why is a Java service <span style={{ color: C.red }}>slow</span> for its first minute?
        </Big>
      </div>
      <Rounds x={60} y={700} w={960} h={420} data={JIT} shown={interpolate(frame, [0, 60], [0, JIT.length], clamp)} />
      <div style={{ position: "absolute", left: 60, top: 1130, font: `700 28px "${FONT.mono}"`, color: C.muted }}>time per call, round by round →</div>
      {frame >= because && (
        <div style={{ position: "absolute", left: 230, top: 650, transform: `scale(${pop(frame, because)})` }}>
          <Pill color={C.red} size={34}>slow start</Pill>
        </div>
      )}
      <Stamp text="NOT MACHINE CODE YET" color={C.red} at={machine} x={540} y={930} rotate={-6} />
      <Sfx at={because} name="pop" volume={0.7} />
      <Sfx at={machine} name="buzz" />
    </>
  );
};

const BYTECODE = ["iload_2", "iconst_3", "if_icmpge 19", "iload_1", "iload_2", "iadd", "istore_1"];
const NATIVE = ["mov eax, [rbp-8]", "mov ecx, 3", "cmp eax, ecx", "mov edx, [rbp-4]", "mov eax, [rbp-8]", "add edx, eax", "mov [rbp-4], edx"];

export const Interpret: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const one = at(line, "one"), instantly = at(line, "instantly"), slow = at(line, "slow");
  const step = Math.max(0, Math.floor((frame - 6) / 22)); // one instruction every 22 frames: slow on purpose
  const cur = Math.min(step, BYTECODE.length - 1);
  return (
    <>
      <Window title="bytecode" x={40} y={190} w={460} size={30} style={{ ...slide(frame, -6, -200, 8) }}>
        {BYTECODE.map((b, n) => (
          <div key={b + n} style={{ color: n === cur ? C.yellow : n < cur ? C.muted : C.text, background: n === cur ? `${C.yellow}22` : "transparent" }}>
            {n === cur ? "▶ " : "  "}{b}
          </div>
        ))}
      </Window>
      <Window title="what the CPU runs (simplified)" x={540} y={190} w={500} size={30} style={{ ...slide(frame, -2, 200, 8) }}>
        {NATIVE.map((m, n) => <div key={m + n} style={{ opacity: n <= cur ? 1 : 0, color: n === cur ? C.green : C.muted }}>{m}</div>)}
      </Window>
      <Arrow a={[470, 290 + cur * 45]} b={[560, 290 + cur * 45]} color={C.yellow} progress={1} />
      <Card x={60} y={720} w={960} h={170} color={C.purple} style={{ display: "flex", alignItems: "center", gap: 30, padding: "0 40px" }}>
        <span style={{ font: `800 60px "${FONT.display}"`, color: C.text }}>Interpreter</span>
        <span style={{ font: `700 34px "${FONT.ui}"`, color: C.muted }}>one at a time, every time</span>
      </Card>
      {frame >= instantly - 2 && (
        <div style={{ position: "absolute", left: 60, top: 940, transform: `scale(${pop(frame, instantly - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.green} size={44}>starts instantly ✓</Pill>
        </div>
      )}
      {frame >= slow - 2 && (
        <div style={{ position: "absolute", left: 560, top: 940, transform: `scale(${pop(frame, slow - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={44}>runs slow ✗</Pill>
        </div>
      )}
      {Array.from({ length: 8 }, (_, n) => <Sfx key={n} at={6 + n * 22} name="tick" volume={0.4} />)}
      <Sfx at={one} name="pop" volume={0.5} />
      <Sfx at={instantly - 2} name="ding" volume={0.5} />
      <Sfx at={slow - 2} name="buzz" volume={0.7} />
    </>
  );
};

/** A speech bubble, popping in at `when`. */
const Bubble: React.FC<{ x: number; y: number; text: string; when: number; color?: string; tag?: string }> =
  ({ x, y, text, when, color = C.border, tag }) => {
    const frame = useCurrentFrame();
    const p = pop(frame, when);
    if (p <= 0.01) return null;
    return (
      <div style={{ position: "absolute", left: x, top: y, transform: `scale(${p})`, transformOrigin: "0 100%", maxWidth: 560,
                    borderRadius: "26px 26px 26px 6px", background: C.raised, border: `3px solid ${color}`, padding: "16px 24px",
                    font: `700 34px "${FONT.ui}"`, color: C.text, boxShadow: "0 16px 36px rgba(0,0,0,.5)" }}>
        {text}{tag && <span style={{ marginLeft: 14, font: `800 28px "${FONT.mono}"`, color }}>{tag}</span>}
      </div>
    );
  };

export const Speeches: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const again = at(line, "again"), memorise = at(line, "memorise");
  const said: [string, number, number, string?, string?][] = [
    ["Welcome, everyone.", 0, 280], ["Thank you for coming!", 14, 400, C.amber, "×1"], ["Our results this year…", 28, 520],
    ["Thank you for coming!", again - 6, 640, C.amber, "×2"], ["Thank you for coming!", again + 6, 760, C.amber, "×3"]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE A CONFERENCE INTERPRETER</Pill>
      </div>
      {said.map(([t, when, y, color, tag], n) => <Bubble key={n} x={60} y={y} text={t} when={when} color={color} tag={tag} />)}
      <Card x={680} y={420} w={340} h={360} color={C.purple} style={{ textAlign: "center", padding: "30px 20px", ...slide(frame, -6, 200, 8) }}>
        <svg width={120} height={120} viewBox="0 0 100 100">
          <circle cx={50} cy={30} r={20} fill={C.purple} />
          <path d="M 14 96 Q 14 58 50 58 Q 86 58 86 96 Z" fill={C.purple} />
        </svg>
        <div style={{ font: `800 40px "${FONT.display}"`, color: C.text, marginTop: 10 }}>interpreter</div>
        <div style={{ font: `700 26px "${FONT.ui}"`, color: C.muted, marginTop: 8 }}>translates live</div>
      </Card>
      {frame >= memorise - 4 && (
        <Card x={60} y={920} w={960} h={200} color={C.green}
              style={{ display: "flex", alignItems: "center", gap: 30, padding: "0 40px", transform: `scale(${pop(frame, memorise - 4)})` }}>
          <span style={{ font: `800 46px "${FONT.ui}"`, color: C.green, flex: "none" }}>MEMORISED</span>
          <span style={{ font: `700 36px "${FONT.ui}"`, color: C.text }}>"Thank you for coming!" now comes out instantly</span>
        </Card>
      )}
      {said.map(([, when], n) => <Sfx key={n} at={when} name="pop" volume={0.5} />)}
      <Sfx at={memorise - 4} name="ding" volume={0.7} />
    </>
  );
};

export const Hot: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const counts = at(line, "counts"), hot = at(line, "hot"), jit = at(line, "jit"), keeps = at(line, "keeps");
  // the counter keeps climbing: the point is that the JVM counts, not any one threshold
  const calls = Math.round(interpolate(frame, [counts, keeps], [1, 100_000], { ...clamp, easing: (x) => x * x }));
  const isHot = frame >= hot;
  const flyP = interpolate(frame, [jit - 6, jit + 6], [0, 1], clamp);
  return (
    <>
      <Card x={60} y={190} w={960} h={200} color={isHot ? C.red : C.border}
            style={{ display: "flex", alignItems: "center", gap: 30, padding: "0 40px", boxShadow: isHot ? `0 0 40px ${C.red}88` : undefined }}>
        <span style={{ font: `800 56px "${FONT.mono}"`, color: C.text }}>work()</span>
        <div>
          <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted }}>calls + loop runs</div>
          <div style={{ font: `800 60px "${FONT.mono}"`, color: isHot ? C.red : C.text }}>{calls.toLocaleString("en-US")}</div>
        </div>
        {isHot && <span style={{ marginLeft: "auto", transform: `scale(${pop(frame, hot)})` }}><Pill color={C.red} size={44}>HOT</Pill></span>}
      </Card>
      <Card x={60} y={520} w={440} h={330} color={C.blue} style={{ padding: "26px 30px" }}>
        <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted }}>main thread</div>
        <div style={{ font: `800 46px "${FONT.display}"`, color: C.text, marginTop: 10 }}>your code</div>
        <div style={{ font: `700 32px "${FONT.ui}"`, color: frame >= keeps ? C.green : C.muted, marginTop: 30 }}>
          keeps running{frame >= keeps ? " ✓" : "…"}
        </div>
        <div style={{ position: "absolute", left: 30, right: 30, bottom: 30, height: 14, borderRadius: 7, background: C.raised, overflow: "hidden" }}>
          <div style={{ position: "absolute", top: 0, bottom: 0, width: 120, borderRadius: 7, background: C.blue, left: ((frame * 9) % 500) - 120 }} />
        </div>
      </Card>
      <Card x={580} y={520} w={440} h={330} color={frame >= jit ? C.green : C.border} style={{ padding: "26px 30px" }}>
        <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted }}>background thread</div>
        <div style={{ font: `800 46px "${FONT.display}"`, color: C.text, marginTop: 10 }}>JIT compiler</div>
        <div style={{ font: `700 32px "${FONT.ui}"`, color: frame >= jit ? C.green : C.muted, marginTop: 30 }}>bytecode → machine code</div>
      </Card>
      {flyP > 0 && flyP < 1 && (
        <div style={{ position: "absolute", left: 240 + flyP * 560, top: 300 + flyP * 350 - Math.sin(flyP * Math.PI) * 120, font: `800 40px "${FONT.mono}"`,
                      color: C.red }}>work()</div>
      )}
      {frame >= jit + 6 && (
        <div style={{ position: "absolute", left: 600, top: 900, transform: `scale(${pop(frame, jit + 6)})` }}>
          <Pill color={C.green} size={40}>work() compiled</Pill>
        </div>
      )}
      <Sfx at={counts} name="tick" />
      <Sfx at={hot} name="hit" volume={0.6} />
      <Sfx at={jit - 6} name="whoosh" volume={0.6} />
      <Sfx at={jit + 6} name="ding" volume={0.6} />
    </>
  );
};

/** The terminal of `java Warm`, showing the first `rounds` rounds. */
const WarmTerm: React.FC<{ rounds: number; from: number[]; lit?: number }> = ({ rounds, from, lit = -1 }) => (
  <Term title="java Warm" x={40} y={180} w={1000} size={27} lines={[
    { t: "$ java Warm", at: -100 },
    ...JIT.slice(0, 8).map((v, n) => ({ t: round(n, v), at: n < rounds ? from[n] ?? -100 : 1e9, color: n === lit ? tierColor(n) : C.muted })),
  ]} />
);

export const Round1: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const one = at(line, "one", 2), thirty = at(line, "30");
  return (
    <>
      <Term title="java Warm" x={40} y={180} w={1000} size={27} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java Warm", at: 4, typed: true },
        { t: round(0, JIT[0]), at: thirty - 2, color: C.red },
        ...JIT.slice(1, 8).map((v, n) => ({ t: round(n + 1, v), at: 1e9 })),
      ]} />
      <Rounds x={60} y={680} w={960} h={460} data={JIT} shown={frame >= one ? 1 : 0} lit={[0]} labels={frame >= thirty ? { 0: "30.1" } : {}} />
      {frame >= thirty && (
        <div style={{ position: "absolute", left: 220, top: 900, transform: `scale(${pop(frame, thirty)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={44}>interpreted</Pill>
        </div>
      )}
      <Sfx at={4} name="tick" />
      <Sfx at={thirty - 2} name="pop" />
    </>
  );
};

export const C1: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const seven = at(line, "7"), c1 = at(line, "c1");
  return (
    <>
      <WarmTerm rounds={2} from={[-100, seven - 2]} lit={1} />
      <Rounds x={60} y={680} w={960} h={460} data={JIT} shown={frame >= seven - 2 ? 1 + ramp(frame, seven - 2, 6) : 1} lit={[1]}
              labels={frame >= seven ? { 0: "30.1", 1: "7.4" } : { 0: "30.1" }} />
      {frame >= c1 - 2 && (
        <div style={{ position: "absolute", left: 300, top: 900, transform: `scale(${pop(frame, c1 - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={44}>C1: compiles fast</Pill>
        </div>
      )}
      <Sfx at={seven - 2} name="pop" />
      <Sfx at={c1 - 2} name="ding" volume={0.6} />
    </>
  );
};

export const C2: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const two = at(line, "2"), c2 = at(line, "c2"), fifteen = at(line, "15");
  // rounds 3 to 8 arrive quickly while "Round eight" is said
  const shown = interpolate(frame, [0, two], [2, 8], clamp);
  const lines = Array.from({ length: 8 }, (_, n) => (n < 2 ? -100 : Math.round(((n - 2) / 6) * two)));
  return (
    <>
      <WarmTerm rounds={8} from={lines} lit={7} />
      <Rounds x={60} y={680} w={960} h={460} data={JIT} shown={shown} lit={frame >= two ? [7] : []}
              labels={frame >= two ? { 0: "30.1", 7: "1.9" } : { 0: "30.1" }} />
      {frame >= c2 - 2 && (
        <div style={{ position: "absolute", left: 420, top: 800, transform: `scale(${pop(frame, c2 - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.green} size={44}>C2: fully optimised</Pill>
        </div>
      )}
      <Stamp text="15× FASTER" color={C.green} at={fifteen} x={600} y={960} rotate={-6} />
      {[0, 1, 2, 3, 4, 5].map((n) => <Sfx key={n} at={Math.round((n / 6) * two)} name="tick" volume={0.5} />)}
      <Sfx at={c2 - 2} name="pop" />
      <Sfx at={fifteen} name="ding" />
    </>
  );
};

export const Xint: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const off = at(line, "off"), never = at(line, "never");
  return (
    <>
      <Term title="java -Xint Warm   (the JIT off)" x={40} y={180} w={1000} size={27} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java -Xint Warm", at: 2, typed: true },
        ...XINT.slice(0, 8).map((v, n) => ({ t: round(n, v), at: off + n * 3, color: C.red })),
      ]} />
      <Rounds x={60} y={680} w={960} h={460} data={XINT} shown={interpolate(frame, [off, off + 30], [0, XINT.length], clamp)} color={() => C.red} />
      <Stamp text="NEVER FASTER" color={C.red} at={never} x={540} y={760} rotate={-6} />
      <Sfx at={2} name="tick" />
      <Sfx at={never} name="buzz" />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const compiled = at(line, "compiled"), interpreted = at(line, "interpreted"), both = at(line, "both"), warm = at(line, "warm");
  const steps: [string, string, string][] = [["javac", "compiles to bytecode", C.purple], ["the JVM", "interprets it", C.red],
    ["the JIT", "compiles the hot parts", C.green]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>1.1'S QUICK TEST, ANSWERED</Pill>
        <Big size={80} style={{ marginTop: 30 }}>
          Compiled <span style={{ opacity: frame >= compiled ? 1 : 0.3 }}>or</span> interpreted?
        </Big>
      </div>
      {frame >= both - 3 && (
        <div style={{ position: "absolute", left: 60, top: 420, transform: `scale(${pop(frame, both - 3)})`, transformOrigin: "0 50%" }}>
          <Big size={170} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>Both.</Big>
        </div>
      )}
      {steps.map(([who, what, color], n) => (
        <Card key={who} x={60} y={640 + n * 150} w={960} h={128} color={color}
              style={{ display: "flex", alignItems: "center", gap: 30, padding: "0 34px", ...slide(frame, both + 2 + n * 6, -200, 8) }}>
          <span style={{ font: `800 48px "${FONT.mono}"`, color, width: 210, flex: "none" }}>{who}</span>
          <span style={{ font: `700 42px "${FONT.ui}"`, color: C.text }}>{what}</span>
        </Card>
      ))}
      {frame >= warm - 3 && (
        <div style={{ position: "absolute", left: 60, top: 1110, transform: `scale(${pop(frame, warm - 3)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={44}>the slow start = warm-up</Pill>
        </div>
      )}
      <Sfx at={interpreted} name="pop" volume={0.5} />
      <Sfx at={both - 3} name="hit" />
      {steps.map((_, n) => <Sfx key={n} at={both + 2 + n * 6} name="pop" volume={0.6} />)}
      <Sfx at={warm - 3} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const byte = at(line, "byte"), minus = at(line, "128"), up = at(line, "127");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <div style={{ display: "flex", gap: 14 }}>
          {["1.1", "1.2", "1.3", "1.4", "1.5"].map((p, n) => (
            <span key={p} style={{ transform: `scale(${pop(frame, n * 3)})` }}><Pill color={C.green} size={28}>{p} ✓</Pill></span>
          ))}
        </div>
        <Big size={100} style={{ marginTop: 40, background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · LESSON 2</Big>
        <Big size={70} style={{ marginTop: 20 }}>Why does a <span style={{ color: C.yellow }}>byte</span> stop at 127?</Big>
      </div>
      {frame >= byte - 4 && (
        <div style={{ position: "absolute", left: 150, top: 720, width: 780, ...slide(frame, byte - 4, 0, 8) }}>
          <div style={{ position: "relative", height: 200 }}>
            <div style={{ position: "absolute", left: 0, right: 0, top: 90, height: 8, borderRadius: 4, background: BRAND }} />
            {([["-128", 0, minus], ["0", 0.5, byte], ["127", 1, up]] as const).map(([t, p, when]) => (
              <div key={t} style={{ position: "absolute", left: `${p * 100}%`, top: 40, transform: `translateX(-50%) scale(${frame >= when ? 1 : 0.6})`,
                                    opacity: frame >= when - 2 ? 1 : 0.3, textAlign: "center" }}>
                <div style={{ width: 28, height: 28, margin: "28px auto 0", borderRadius: 14, background: C.text }} />
                <div style={{ font: `800 56px "${FONT.mono}"`, color: t === "0" ? C.text : C.yellow, marginTop: 20 }}>{t}</div>
              </div>
            ))}
          </div>
        </div>
      )}
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for Lesson 2
      </div>
      {[0, 1, 2, 3, 4].map((n) => <Sfx key={n} at={n * 3} name="tick" volume={0.5} />)}
      <Sfx at={minus} name="pop" />
      <Sfx at={up} name="pop" />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const hide = at(line, "hide"), comment = at(line, "comment");
  const veil = ramp(frame, hide, 10);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <Big size={86} style={{ marginTop: 34 }}>How would you <span style={{ color: C.yellow }}>hide</span> warm-up from your users?</Big>
      </div>
      <Rounds x={60} y={600} w={960} h={420} data={JIT} shown={JIT.length} />
      <div style={{ position: "absolute", left: 50, top: 560, width: 80 + 7 * 80 * veil, height: 480, borderRadius: 24,
                    background: "rgba(10,13,18,.85)", border: `4px dashed ${C.yellow}`, opacity: veil, display: "flex", alignItems: "center",
                    justifyContent: "center", font: `800 60px "${FONT.display}"`, color: C.yellow }}>{veil > 0.8 ? "?" : ""}</div>
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1070, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "24px 30px" }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 44px "${FONT.ui}"`, color: C.text }}>
            Comment your idea
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      <Sfx at={hide} name="whoosh" volume={0.6} />
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
