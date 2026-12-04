// The eleven scenes of Java Under the Hood 2.5, "Why does this ternary throw a NullPointerException?"
// (content/java/2.5-ternary-npe/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every output is what JDK 17.0.18 printed for
// samples/Ternary.java (javac -g), samples/Fixed.java and samples/Cache.java.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Arrow, Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);

const TERNARY = ["Integer cached = null;", "Integer result = flag ? cached : 0;"];

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const npe = at(line, "nullpointerexception"), no = at(line, "no");
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={96} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`, transformOrigin: "0 50%" }}>
          Why does this line <span style={{ color: C.red }}>throw?</span>
        </Big>
      </div>
      <Window title="Ternary.java" x={40} y={520} w={1000} size={40} style={{ ...slide(frame, -4, 0, 8) }}>
        {TERNARY.map((l, n) => <div key={n} style={{ background: n === 1 && frame >= npe ? `${C.red}22` : "transparent" }}>{paintJava(l)}</div>)}
      </Window>
      {frame >= npe && (
        <div style={{ position: "absolute", left: 60, top: 760, transform: `scale(${pop(frame, npe)})`, transformOrigin: "0 50%" }}>
          <span style={{ display: "inline-block", font: `800 52px "${FONT.mono}"`, color: "#fff", background: C.red, borderRadius: 18, padding: "12px 26px" }}>
            NullPointerException
          </span>
        </div>
      )}
      <Stamp text="NO METHOD CALL?" color={C.yellow} at={no + 4} x={560} y={1010} rotate={-6} />
      <Sfx at={npe} name="buzz" />
      <Sfx at={no + 4} name="hit" volume={0.6} />
    </>
  );
};

export const Message: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const cannot = at(line, "cannot"), cached = at(line, "cached"), never = at(line, "never");
  return (
    <>
      <Term title="java Ternary" x={40} y={190} w={1000} size={32} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java Ternary", at: -100 },
        { t: "Exception in thread \"main\"", at: 0, color: C.red },
        { t: "java.lang.NullPointerException:", at: 2, color: C.red },
        { t: "Cannot invoke \"java.lang.Integer.intValue()\"", at: cannot, color: frame >= never ? C.yellow : C.red },
        { t: "because \"cached\" is null", at: cached, color: C.red },
      ]} />
      {frame >= never - 2 && (
        <div style={{ position: "absolute", left: 60, top: 620, transform: `scale(${pop(frame, never - 2)})`, transformOrigin: "0 50%" }}>
          <Big size={80}>We never wrote <span style={{ color: C.yellow, fontFamily: FONT.mono }}>intValue()</span></Big>
        </div>
      )}
      <Sfx at={cannot} name="tick" />
      <Sfx at={never - 2} name="pop" />
    </>
  );
};

export const Type: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  // "Integer" also starts with "int": the int on its own is the second match
  const one = at(line, "one"), integer = at(line, "integer"), int = at(line, "int", 2), whole = at(line, "whole");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>A TERNARY HAS ONE TYPE</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 300, font: `800 64px "${FONT.mono}"`, color: C.text, ...slide(frame, -6, 0, 8) }}>
        flag ? <span style={{ color: C.blue }}>cached</span> : <span style={{ color: C.amber }}>0</span>
      </div>
      {([["cached", "Integer", C.blue, integer, 90], ["0", "int", C.amber, int, 590]] as const).map(([v, t, color, when, x]) => (
        <Card key={v} x={x} y={470} w={430} h={190} color={color}
              style={{ textAlign: "center", padding: "26px 0", transform: `scale(${frame >= when - 2 ? pop(frame, when - 2) : 0})` }}>
          <div style={{ font: `800 44px "${FONT.mono}"`, color: C.text }}>{v}</div>
          <div style={{ font: `800 56px "${FONT.mono}"`, color, marginTop: 10 }}>{t}</div>
        </Card>
      ))}
      <Arrow a={[305, 680]} b={[470, 850]} color={C.blue} progress={ramp(frame, whole - 6, 10)} />
      <Arrow a={[805, 680]} b={[610, 850]} color={C.amber} progress={ramp(frame, whole - 6, 10)} />
      {frame >= whole && (
        <Card x={340} y={860} w={400} h={200} color={C.amber} style={{ textAlign: "center", padding: "30px 0", transform: `scale(${pop(frame, whole)})`,
                                                                       boxShadow: `0 0 50px ${C.amber}66` }}>
          <div style={{ font: `700 30px "${FONT.ui}"`, color: C.muted }}>the whole thing</div>
          <div style={{ font: `800 90px "${FONT.mono}"`, color: C.amber }}>int</div>
        </Card>
      )}
      <Sfx at={one} name="tick" />
      <Sfx at={integer - 2} name="pop" />
      <Sfx at={int - 2} name="pop" />
      <Sfx at={whole} name="ding" volume={0.6} />
    </>
  );
};

/** A gift box around a value; `open` lifts the lid; `empty` draws only a dashed outline (null: no box). */
const Box: React.FC<{ x: number; y: number; label: string; value?: string; open: number; empty?: boolean; color: string }> =
  ({ x, y, label, value, open, empty = false, color }) => (
    <div style={{ position: "absolute", left: x, top: y, width: 380, height: 400 }}>
      {empty ? (
        <div style={{ position: "absolute", left: 20, top: 120, width: 340, height: 240, borderRadius: 20, border: `6px dashed ${C.muted}`,
                      display: "flex", alignItems: "center", justifyContent: "center", font: `800 60px "${FONT.mono}"`, color: C.muted }}>null</div>
      ) : (
        <>
          <div style={{ position: "absolute", left: 20, top: 140, width: 340, height: 220, borderRadius: 18, background: `${color}33`, border: `6px solid ${color}` }} />
          {value && (
            <div style={{ position: "absolute", left: 0, right: 0, top: 200 - open * 150, textAlign: "center", font: `800 80px "${FONT.mono}"`, color: C.text,
                          opacity: Math.min(1, open * 2) }}>{value}</div>
          )}
          <div style={{ position: "absolute", left: 0, top: 100 - open * 70, width: 380, height: 60, borderRadius: 14, background: color,
                        transform: `rotate(${-open * 25}deg)`, transformOrigin: "0 100%" }} />
        </>
      )}
      <div style={{ position: "absolute", left: 0, right: 0, top: 380, textAlign: "center", font: `800 38px "${FONT.mono}"`, color: C.text }}>{label}</div>
    </div>
  );

export const BoxScene: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const box = at(line, "box"), opens = at(line, "opens"), intValue = at(line, "intvalue"), no = at(line, "no");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE A BOX AROUND A VALUE</Pill>
      </div>
      <Box x={60} y={420} label="Integer five" value="5" open={ramp(frame, opens, 10)} color={C.blue} />
      {frame >= intValue - 2 && (
        <div style={{ position: "absolute", left: 90, top: 880, transform: `scale(${pop(frame, intValue - 2)})` }}>
          <Pill color={C.green} size={36}>intValue() → 5 ✓</Pill>
        </div>
      )}
      <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, no - 10, 200, 10) }}>
        <Box x={620} y={420} label="cached" open={0} empty color={C.blue} />
      </div>
      {frame >= no + 4 && (
        <div style={{ position: "absolute", left: 600, top: 880, transform: `scale(${pop(frame, no + 4)})` }}>
          <Pill color={C.red} size={36}>intValue() → crash</Pill>
        </div>
      )}
      <Sfx at={box} name="pop" volume={0.6} />
      <Sfx at={opens} name="whoosh" volume={0.6} />
      <Sfx at={no + 4} name="buzz" />
    </>
  );
};

export const Javap: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const hidden = at(line, "hidden");
  return (
    <>
      <Window title="Ternary.java" x={40} y={190} w={1000} size={36} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("Integer result = flag ? cached : 0;")}</div>
      </Window>
      <Term title="javap -c Ternary" x={40} y={380} w={1000} size={32} style={{ ...slide(frame, -2, 0, 8) }} lines={[
        { t: "$ javap -c Ternary", at: 0, typed: true },
        { t: "...", at: 8, color: C.muted },
        { t: "9: invokevirtual Integer.intValue", at: hidden - 4, color: C.yellow },
        { t: "16: invokestatic Integer.valueOf", at: hidden + 4, color: C.muted },
      ]} />
      {frame >= hidden && (
        <div style={{ position: "absolute", left: 60, top: 720, transform: `scale(${pop(frame, hidden)})`, transformOrigin: "0 50%" }}>
          <Big size={84}>the call you <span style={{ color: C.yellow }}>never wrote</span></Big>
        </div>
      )}
      <Sfx at={hidden - 4} name="hit" volume={0.6} />
    </>
  );
};

export const Fix: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const both = at(line, "both"), valueOf = at(line, "integer.valueof"), crash = at(line, "crash");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.green} size={34}>THE FIX</Pill>
      </div>
      <Window title="Fixed.java" x={40} y={290} w={1000} size={34} style={{ ...slide(frame, both - 6, 0, 8) }}>
        <div style={{ textDecoration: `line-through ${C.red} 4px`, opacity: 0.5 }}>{paintJava("... flag ? cached : 0;")}</div>
        <div style={{ background: frame >= valueOf ? `${C.green}22` : "transparent" }}>{paintJava("... flag ? cached : Integer.valueOf(0);")}</div>
      </Window>
      <Term title="java Fixed" x={40} y={560} w={1000} size={36} style={{ ...slide(frame, valueOf, 0, 8) }} lines={[
        { t: "$ java Fixed", at: valueOf + 2, typed: true },
        { t: "null", at: crash - 6, color: C.green },
      ]} />
      <Stamp text="NO CRASH ✓" color={C.green} at={crash} x={620} y={920} rotate={-6} />
      <Sfx at={valueOf} name="pop" />
      <Sfx at={crash} name="ding" volume={0.7} />
    </>
  );
};

export const Cache: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const t127 = at(line, "127", 2), tru = at(line, "true"), f128 = at(line, "128"), fls = at(line, "false");
  const rows: [string, string, string, number, number][] = [["Integer a = 127, b = 127;", "a == b", "true", t127 - 6, tru],
    ["Integer c = 128, d = 128;", "c == d", "false", f128 - 6, fls]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>BONUS TRAP</Pill>
      </div>
      {rows.map(([decl, cmp, result, when, lit], n) => (
        <Card key={decl} x={60} y={300 + n * 380} w={960} h={320} color={frame >= lit ? (n ? C.red : C.green) : C.border}
              style={{ padding: "30px 36px", ...slide(frame, when, n ? 200 : -200, 8) }}>
          <div style={{ font: `700 44px "${FONT.mono}"` }}>{paintJava(decl)}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 30, marginTop: 40 }}>
            <span style={{ font: `800 66px "${FONT.mono}"`, color: C.text }}>{cmp}</span>
            <span style={{ font: `800 90px "${FONT.mono}"`, color: n ? C.red : C.green, opacity: frame >= lit ? 1 : 0,
                           transform: `scale(${frame >= lit ? pop(frame, lit) : 0})`, display: "inline-block" }}>{result}</span>
          </div>
        </Card>
      ))}
      <Sfx at={tru} name="ding" volume={0.6} />
      <Sfx at={fls} name="buzz" />
    </>
  );
};

export const Shelf: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const reuses = at(line, "reuses"), min = at(line, "128"), max = at(line, "127"), equals = at(line, "equals");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>READY-MADE BOXES</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 300, width: 960, height: 330, borderRadius: 26, border: `4px solid ${C.border}`, background: C.surface,
                    ...slide(frame, reuses - 6, 0, 8) }}>
        <div style={{ position: "absolute", left: 30, top: 18, font: `700 30px "${FONT.mono}"`, color: C.muted }}>Integer cache: one box per value</div>
        {Array.from({ length: 11 }, (_, n) => (
          <div key={n} style={{ position: "absolute", left: 30 + n * 82, top: 110, width: 70, height: 110, borderRadius: 10, background: `${C.blue}44`,
                                border: `3px solid ${C.blue}`, opacity: ramp(frame, reuses + n, 4) }} />
        ))}
        <div style={{ position: "absolute", left: 30, top: 250, font: `800 46px "${FONT.mono}"`, color: C.green, opacity: ramp(frame, min - 2, 6) }}>-128</div>
        <div style={{ position: "absolute", right: 30, top: 250, font: `800 46px "${FONT.mono}"`, color: C.green, opacity: ramp(frame, max - 2, 6) }}>127</div>
      </div>
      <div style={{ position: "absolute", left: 60, top: 680, font: `700 40px/1.4 "${FONT.ui}"`, color: C.text, opacity: ramp(frame, max + 6, 8) }}>
        Inside: the same box every time, so == is true.<br />
        <span style={{ color: C.red }}>128 and up: a new box each time, so == is false.</span>
      </div>
      {frame >= equals - 2 && (
        <div style={{ position: "absolute", left: 60, top: 900, transform: `scale(${pop(frame, equals - 2)})`, transformOrigin: "0 50%",
                      font: `800 56px "${FONT.mono}"`, color: C.green }}>
          c.equals(d) → true ✓
        </div>
      )}
      <Sfx at={reuses - 6} name="whoosh" volume={0.6} />
      <Sfx at={equals - 2} name="ding" volume={0.6} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const mixing = at(line, "mixing"), unboxes = at(line, "unboxes"), throws = at(line, "throws");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "Integer + int → int", "the ternary unboxes the Integer", C.amber, mixing, unboxes],
    ["②", "Unboxing null throws", "both sides Integer: no unboxing", C.red, unboxes + 6, throws]];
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
            <span style={{ font: `800 62px "${FONT.mono}"`, color: C.text }}>{title}</span>
          </div>
          <div style={{ font: `700 42px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 24 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={mixing - 6} name="whoosh" volume={0.6} />
      <Sfx at={unboxes} name="pop" />
      <Sfx at={throws} name="buzz" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const three = at(line, "three"), never = at(line, "never");
  const follow = pop(frame, 4);
  const b = Math.round(interpolate(frame, [three, never + 10], [120, 135], clamp));
  const shown = ((b + 128) % 256) - 128; // a byte wraps from 127 to -128
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <div style={{ display: "flex", gap: 14 }}>
          {["2.1", "2.2", "2.3", "2.4", "2.5"].map((p, n) => (
            <span key={p} style={{ transform: `scale(${pop(frame, n * 3)})` }}><Pill color={C.green} size={28}>{p} ✓</Pill></span>
          ))}
        </div>
        <Big size={100} style={{ marginTop: 40, background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · LESSON 3</Big>
        <Big size={70} style={{ marginTop: 20 }}>This loop over a byte never ends</Big>
      </div>
      <Window title="Loop.java" x={40} y={640} w={1000} size={40} style={{ ...slide(frame, three - 6, 0, 8) }}>
        <div>{paintJava("for (byte b = 0; b < 200; b++)")}</div>
        <div style={{ font: `800 64px "${FONT.mono}"`, color: shown < 0 ? C.red : C.text, marginTop: 10 }}>b = {shown}</div>
      </Window>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 46px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for Lesson 3
      </div>
      {[0, 1, 2, 3, 4].map((n) => <Sfx key={n} at={n * 3} name="tick" volume={0.5} />)}
      <Sfx at={never} name="buzz" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const tru = at(line, "true"), comment = at(line, "comment");
  const opts: [string, string, number][] = [["true", C.green, tru + 2], ["false", C.red, tru + 8]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 34, borderRadius: 22, background: "#0d1117", border: `3px solid ${C.border}`, padding: "22px 30px",
                      font: `700 54px/1.4 "${FONT.mono}"`, ...slide(frame, -6, 0, 8) }}>
          <div>{paintJava("Long id = 127L;")}</div>
          <div>{paintJava("id.equals(127)")}</div>
        </div>
      </div>
      {opts.map(([name, color, when], n) => (
        <Card key={name} x={60 + n * 490} y={640} w={470} h={220} color={color}
              style={{ display: "flex", alignItems: "center", justifyContent: "center", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ font: `800 100px "${FONT.mono}"`, color }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 960, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "22px 30px" }}>
          <div style={{ width: 66, height: 66, borderRadius: 33, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 42px "${FONT.ui}"`, color: C.text }}>
            Comment true or false
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      {opts.map(([name, , when]) => <Sfx key={name} at={when} name="pop" volume={0.7} />)}
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
