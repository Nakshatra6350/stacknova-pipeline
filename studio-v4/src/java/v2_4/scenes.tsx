// The eleven scenes of Java Under the Hood 2.4, "Why isn't 0.1 + 0.2 equal to 0.3?"
// (content/java/2.4-floating-point/script.yaml). Each scene runs from its line's start until the next
// line starts and times its beats to its line's words. Every output is what JDK 17.0.18 printed for
// samples/Decimals.java and samples/Money.java (and python and node for the same sum).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);

const SUM = "0.30000000000000004";
/** 0.30000000000000004 with the stray 4 in red. */
const Sum: React.FC<{ size: number }> = ({ size }) => (
  <span style={{ font: `800 ${size}px "${FONT.mono}"`, color: C.text }}>{SUM.slice(0, -1)}<span style={{ color: C.red }}>4</span></span>
);

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const three = at(line, "0.3"), every = at(line, "every");
  const typed = "0.1 + 0.2".slice(0, Math.floor(frame / 2));
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <div style={{ marginTop: 40, font: `800 150px "${FONT.mono}"`, color: C.text }}>{typed || " "}</div>
        <div style={{ font: `800 150px "${FONT.mono}"`, color: frame >= three ? C.red : C.muted, opacity: ramp(frame, 18, 8) }}>
          {frame >= three ? "≠" : "="} 0.3{frame >= three ? "" : "?"}
        </div>
      </div>
      {frame >= every - 2 && (
        <div style={{ position: "absolute", left: 60, top: 820, display: "flex", gap: 20 }}>
          {["Java", "Python", "JavaScript"].map((l, n) => (
            <span key={l} style={{ transform: `scale(${pop(frame, every - 2 + n * 4)})` }}><Pill color={[C.amber, C.blue, C.yellow][n]} size={44}>{l}</Pill></span>
          ))}
        </div>
      )}
      <Stamp text="NOT 0.3" color={C.red} at={three + 2} x={700} y={1040} rotate={-7} />
      {[0, 4, 8, 12, 16].map((f) => <Sfx key={f} at={f} name="tick" volume={0.4} />)}
      <Sfx at={three + 2} name="buzz" />
      <Sfx at={every - 2} name="pop" />
    </>
  );
};

export const Output: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const java = at(line, "java"), python = at(line, "python"), js = at(line, "javascript"), four = at(line, "4");
  const shells: [string, string, number][] = [["jshell", "jshell> 0.1 + 0.2", java], ["python", ">>> 0.1 + 0.2", python], ["node", "> 0.1 + 0.2", js]];
  return (
    <>
      {shells.map(([title, cmd, when], n) => (
        <Window key={title} title={title} x={40} y={190 + n * 280} w={1000} size={40} style={{ ...slide(frame, when - 6, n % 2 ? 200 : -200, 8) }}>
          <div style={{ color: C.muted }}>{cmd}</div>
          <div style={{ opacity: frame >= when + 2 ? 1 : 0 }}><Sum size={58} /></div>
        </Window>
      ))}
      {frame >= four - 4 && (
        <div style={{ position: "absolute", left: 60, top: 1050, transform: `scale(${pop(frame, four - 4)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={44}>0.3, fifteen zeros, and a 4</Pill>
        </div>
      )}
      {shells.map(([title, , when]) => <Sfx key={title} at={when + 2} name="pop" volume={0.7} />)}
      <Sfx at={four - 4} name="buzz" volume={0.6} />
    </>
  );
};

export const Third: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const decimal = at(line, "decimal"), forever = at(line, "forever"), stop = at(line, "stop");
  const threes = Math.max(0, Math.floor((frame - decimal) / 2));
  const cut = frame >= stop;
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE ONE THIRD, IN DECIMAL</Pill>
        <Big size={120} style={{ marginTop: 30 }}>1 ÷ 3 =</Big>
      </div>
      <div style={{ position: "absolute", left: 60, top: 520, width: 960, font: `800 96px/1.15 "${FONT.mono}"`, color: C.text, wordBreak: "break-all",
                    opacity: ramp(frame, decimal - 4, 6) }}>
        0.{"3".repeat(cut ? Math.min(threes, 10) : Math.min(threes, 34))}{cut ? <span style={{ color: C.red }}>…</span> : null}
      </div>
      {frame >= forever && !cut && (
        <div style={{ position: "absolute", left: 60, top: 1060, transform: `scale(${pop(frame, forever)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={44}>forever</Pill>
        </div>
      )}
      {cut && (
        <div style={{ position: "absolute", left: 60, top: 1060, transform: `scale(${pop(frame, stop)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={44}>stop somewhere = round</Pill>
        </div>
      )}
      {Array.from({ length: 8 }, (_, n) => <Sfx key={n} at={decimal + n * 6} name="tick" volume={0.35} />)}
      <Sfx at={stop} name="hit" volume={0.6} />
    </>
  );
};

// 0.1's 52 fraction bits, as Double.doubleToLongBits(0.1) gives them: 1001 repeating, rounded up at the end
const FRACTION = "1001100110011001100110011001100110011001100110011010";

export const Binary: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const repeats = at(line, "repeats"), keeps = at(line, "keeps"), rounds = at(line, "rounds");
  const shown = Math.floor(interpolate(frame, [keeps - 4, keeps + 30], [0, 52], clamp));
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={110}>0.1 in binary</Big>
      </div>
      <div style={{ position: "absolute", left: 60, top: 360, width: 960, font: `800 60px/1.3 "${FONT.mono}"`, color: C.text, ...slide(frame, -4, 0, 8) }}>
        0.0
        {["0011", "0011", "0011", "0011"].map((g, n) => (
          <span key={n} style={{ color: frame >= repeats + n * 4 ? C.yellow : C.text, marginLeft: 16 }}>{g}</span>
        ))}
        <span style={{ color: C.muted, marginLeft: 16 }}>…</span>
      </div>
      {frame >= repeats && (
        <div style={{ position: "absolute", left: 60, top: 470, transform: `scale(${pop(frame, repeats)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.yellow} size={38}>the 0011 never ends</Pill>
        </div>
      )}
      <Card x={60} y={600} w={960} h={420} color={frame >= rounds ? C.red : C.border} style={{ padding: "26px 34px", ...slide(frame, keeps - 8, 0, 8) }}>
        <div style={{ font: `700 30px "${FONT.mono}"`, color: C.muted, marginBottom: 14 }}>a double keeps 52 fraction bits (Double.doubleToLongBits(0.1))</div>
        <div style={{ font: `700 50px/1.4 "${FONT.mono}"`, color: C.text, wordBreak: "break-all" }}>
          {FRACTION.slice(0, shown).split("").map((b, n) => (
            <span key={n} style={{ color: n >= 48 && frame >= rounds ? C.red : C.text, marginRight: n % 4 === 3 ? 18 : 0 }}>{b}</span>
          ))}
        </div>
      </Card>
      {frame >= rounds && (
        <div style={{ position: "absolute", left: 60, top: 1060, transform: `scale(${pop(frame, rounds)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={40}>…1001 rounded to …1010</Pill>
        </div>
      )}
      <Sfx at={repeats} name="pop" />
      {Array.from({ length: 6 }, (_, n) => <Sfx key={n} at={keeps - 4 + n * 6} name="tick" volume={0.4} />)}
      <Sfx at={rounds} name="buzz" volume={0.6} />
    </>
  );
};

const EXACT = "0.1000000000000000055511151231257827021181583404541015625";

export const Exact: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const really = at(line, "really"), self = at(line, "this");
  const shown = Math.floor(interpolate(frame, [self - 4, self + 30], [3, EXACT.length], clamp));
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={86}>The double "0.1" is <span style={{ color: C.yellow }}>really</span>:</Big>
      </div>
      <Term title="new BigDecimal(0.1)" x={40} y={420} w={1000} size={34} style={{ ...slide(frame, really - 8, 0, 8) }} lines={[
        { t: "jshell> new BigDecimal(0.1)", at: really - 4, typed: true, color: C.muted },
      ]} />
      <div style={{ position: "absolute", left: 60, top: 640, width: 960, font: `800 76px/1.25 "${FONT.mono}"`, wordBreak: "break-all" }}>
        {EXACT.slice(0, shown).split("").map((d, n) => <span key={n} style={{ color: n < 3 ? C.text : n < 17 ? C.muted : C.red }}>{d}</span>)}
      </div>
      {[0, 1, 2, 3, 4].map((n) => <Sfx key={n} at={self - 4 + n * 6} name="tick" volume={0.45} />)}
    </>
  );
};

export const Cents: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const money = at(line, "money"), times = at(line, "100"), int = at(line, "int"), cents = at(line, "434");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>NOW, MONEY</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 280, display: "flex", alignItems: "center", gap: 40, ...slide(frame, money - 4, -200, 8) }}>
        <div style={{ position: "relative", width: 440, height: 200, borderRadius: "30px 90px 90px 30px", background: C.amber, display: "flex", paddingRight: 60, boxSizing: "border-box",
                      alignItems: "center", justifyContent: "center", font: `800 96px "${FONT.display}"`, color: "#0a0d12" }}>
          $4.35
          <div style={{ position: "absolute", right: 36, top: 82, width: 36, height: 36, borderRadius: 18, background: C.bg }} />
        </div>
        <span style={{ font: `800 60px "${FONT.ui}"`, color: C.muted }}>in cents?</span>
      </div>
      <Window title="Money.java" x={40} y={560} w={1000} size={44} style={{ ...slide(frame, times - 6, 0, 8) }}>
        <div>{paintJava("(int) (4.35 * 100)")}</div>
      </Window>
      <Term title="java Money" x={40} y={760} w={1000} size={36} style={{ ...slide(frame, int - 6, 0, 8) }} lines={[
        { t: "4.35 * 100        = 434.99999999999994", at: int - 2, color: C.muted },
        { t: "(int) (4.35 * 100) = 434", at: cents - 2, color: C.red },
      ]} />
      <Stamp text="1 CENT GONE" color={C.red} at={cents + 4} x={620} y={1110} rotate={-6} />
      <Sfx at={money - 4} name="whoosh" volume={0.6} />
      <Sfx at={int - 2} name="tick" />
      <Sfx at={cents + 4} name="buzz" />
    </>
  );
};

// Java's running total of 0.10, ten times (samples/Money.java)
const RUNNING = ["0.1", "0.2", "0.30000000000000004", "0.4", "0.5", "0.6", "0.7", "0.7999999999999999", "0.8999999999999999", "0.9999999999999999"];

export const Dimes: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const ten = at(line, "10"), times = at(line, "times"), not = at(line, "not");
  const added = Math.min(10, Math.max(0, Math.floor(interpolate(frame, [ten, not - 2], [0, 10], clamp))));
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, display: "flex", flexWrap: "wrap", gap: 14, width: 960 }}>
        {Array.from({ length: 10 }, (_, n) => (
          <div key={n} style={{ width: 82, height: 82, borderRadius: 41, background: n < added ? "#c9d3de" : C.raised, border: `4px solid ${n < added ? "#9aa5b4" : C.border}`,
                                display: "flex", alignItems: "center", justifyContent: "center", font: `800 28px "${FONT.ui}"`, color: "#0a0d12",
                                transform: `scale(${n < added ? pop(frame, ten + n * ((not - 2 - ten) / 10)) : 0.8})` }}>10¢</div>
        ))}
      </div>
      <Term title="total += 0.10" x={40} y={340} w={1000} size={34} lines={RUNNING.map((v, n) => ({
        t: `${String(n + 1).padStart(2)}: ${v}`, at: n < added ? -100 : 1e9, color: v.length > 4 ? C.red : C.text }))} />
      {frame >= not && (
        <div style={{ position: "absolute", left: 60, top: 1000, display: "flex", alignItems: "center", gap: 30, transform: `scale(${pop(frame, not)})`,
                      transformOrigin: "0 50%" }}>
          <span style={{ font: `800 64px "${FONT.mono}"`, color: C.red }}>== 1.0</span>
          <Pill color={C.red} size={48}>false</Pill>
        </div>
      )}
      <Sfx at={times} name="tick" />
      {Array.from({ length: 10 }, (_, n) => <Sfx key={n} at={Math.round(ten + n * ((not - 2 - ten) / 10))} name="pop" volume={0.4} />)}
      <Sfx at={not} name="buzz" />
    </>
  );
};

export const Fix: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const big = at(line, "bigdecimal"), string = at(line, "string"), cents = at(line, "cents"), long = at(line, "long");
  const rows: [string, string, string, number, number][] = [
    ['new BigDecimal("0.10")', "ten times = 1.00 ✓", "made from a String, not a double", big, string],
    ["long cents = 10;", "ten times = 100 ✓", "count the smallest unit", cents - 4, long]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.green} size={34}>THE FIX</Pill>
      </div>
      {rows.map(([code, result, note, when, lit], n) => (
        <Card key={code} x={60} y={300 + n * 400} w={960} h={340} color={frame >= lit ? C.green : C.border}
              style={{ padding: "30px 36px", ...slide(frame, when - 6, n ? 200 : -200, 8) }}>
          <div style={{ font: `700 50px "${FONT.mono}"` }}>{paintJava(code)}</div>
          <div style={{ font: `800 64px "${FONT.mono}"`, color: C.green, marginTop: 30, opacity: frame >= lit ? 1 : 0.3 }}>{result}</div>
          <div style={{ font: `700 34px "${FONT.ui}"`, color: C.muted, marginTop: 20 }}>{note}</div>
        </Card>
      ))}
      <Sfx at={big - 6} name="whoosh" volume={0.6} />
      <Sfx at={string} name="ding" volume={0.6} />
      <Sfx at={cents - 10} name="whoosh" volume={0.6} />
      <Sfx at={long} name="ding" volume={0.6} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const exact = at(line, "exact"), never = at(line, "never"), dbl = at(line, "double");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "0.1 isn't exact", "it repeats in binary, so a double rounds it", C.yellow, exact - 10, exact],
    ["②", "Money: never a double", "BigDecimal from a String, or a long of cents", C.green, never - 6, dbl]];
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
            <span style={{ font: `800 70px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>{title}</span>
          </div>
          <div style={{ font: `700 42px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 24 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={exact - 16} name="whoosh" volume={0.6} />
      <Sfx at={exact} name="pop" />
      <Sfx at={never - 12} name="whoosh" volume={0.6} />
      <Sfx at={dbl} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const ternary = at(line, "ternary"), sight = at(line, "sight");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 2.5</Big>
        <Big size={70} style={{ marginTop: 26 }}>A ternary that throws, with no method call in sight</Big>
      </div>
      <Window title="Ternary.java" x={40} y={620} w={1000} size={38} style={{ ...slide(frame, ternary - 6, 0, 8) }}>
        <div>{paintJava("Integer cached = null;")}</div>
        <div>{paintJava("Integer r = flag ? cached : 0;")}</div>
        <div style={{ color: C.red, opacity: ramp(frame, sight - 6, 6) }}>NullPointerException</div>
      </Window>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 2.5
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={sight - 6} name="buzz" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const eq = at(line, "0.75"), comment = at(line, "comment");
  const opts: [string, string, number][] = [["yes", C.green, eq + 2], ["no", C.red, eq + 8]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 40, font: `800 100px "${FONT.mono}"`, color: C.text, ...slide(frame, -6, 0, 8) }}>0.5 + 0.25</div>
        <div style={{ font: `800 100px "${FONT.mono}"`, color: C.yellow }}>== 0.75 ?</div>
      </div>
      {opts.map(([name, color, when], n) => (
        <Card key={name} x={60 + n * 490} y={680} w={470} h={220} color={color}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ font: `800 110px "${FONT.display}"`, color }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1000, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "22px 30px" }}>
          <div style={{ width: 66, height: 66, borderRadius: 33, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 42px "${FONT.ui}"`, color: C.text }}>
            Comment yes or no
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      {opts.map(([name, , when]) => <Sfx key={name} at={when} name="pop" volume={0.7} />)}
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
