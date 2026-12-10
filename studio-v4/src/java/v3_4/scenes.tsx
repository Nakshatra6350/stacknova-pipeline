// The eleven scenes of Java Under the Hood 3.4, "These two Strings have the same hash code. So how does
// a String switch tell them apart?" (content/java/3.4-string-switch/script.yaml). Each scene runs from
// its line's start until the next line starts and times its beats to its line's words. Every output and
// javap line is what JDK 17.0.18 printed for samples/Hashes.java and samples/Collide.java, and
// content/java/lesson-03/samples/Check.java (the GET/POST switch).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };
const HASH = C.amber, EQ = C.green;

/** A String and its hash code: `"Aa".hashCode()` on the left, the number popping in at `when`. */
const HashRow: React.FC<{ s: string; hash: string; y: number; enter: number; when: number; lit?: boolean; size?: number }> =
  ({ s, hash, y, enter, when, lit = false, size = 56 }) => {
    const frame = useCurrentFrame();
    return (
      <Card x={60} y={y} w={960} h={size * 2.4} color={lit ? HASH : C.border}
            style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px", ...slide(frame, enter, -200, 8) }}>
        <span style={{ font: `800 ${size}px "${FONT.mono}"` }}>{paintJava(`"${s}".hashCode()`)}</span>
        <span style={{ font: `800 ${size * 1.2}px "${FONT.mono}"`, color: HASH, display: "inline-block",
                       transform: `scale(${frame >= when ? pop(frame, when) : 0})` }}>{hash}</span>
      </Card>
    );
  };

/** Bytecode rows in a window, each shown from its own frame and tinted from `tintAt`. */
type Row = { t: string; at?: number; color?: string; tint?: string; tintAt?: number };
const Listing: React.FC<{ title: string; x: number; y: number; w: number; size: number; rows: Row[]; style?: React.CSSProperties }> =
  ({ title, x, y, w, size, rows, style }) => {
    const frame = useCurrentFrame();
    return (
      <Window title={title} x={x} y={y} w={w} size={size} style={style}>
        {rows.map((r, n) => (
          <div key={n} style={{ color: r.color ?? C.text, opacity: frame >= (r.at ?? -100) ? 1 : 0, margin: "0 -22px", padding: "0 22px",
                                background: r.tint && frame >= (r.tintAt ?? 0) ? `${r.tint}2e` : "transparent" }}>{r.t}</div>
        ))}
      </Window>
    );
  };

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const same = at(line, "same"), apart = at(line, "apart");
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={100} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`, transformOrigin: "0 50%" }}>
          Two Strings, <span style={{ color: HASH }}>one hash code</span>
        </Big>
      </div>
      <HashRow s="Aa" hash="2112" y={530} enter={-4} when={same} lit={frame >= same} />
      <HashRow s="BB" hash="2112" y={700} enter={0} when={same + 4} lit={frame >= same} />
      <Window title="Pick.java" x={40} y={900} w={1000} size={40} style={{ ...slide(frame, apart - 16, 0, 8) }}>
        <div>{paintJava("switch (s) { case \"Aa\": … case \"BB\": … }")}</div>
      </Window>
      <Stamp text="WHICH ONE?" color={C.yellow} at={apart} x={560} y={1160} rotate={-6} />
      <Sfx at={same} name="pop" />
      <Sfx at={same + 4} name="pop" />
      <Sfx at={apart} name="hit" volume={0.6} />
    </>
  );
};

export const Ints: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const int = at(line, "int"), javac = at(line, "javac"), number = at(line, "number"), hash = at(line, "hash");
  // three Strings turn into their hash codes, one after another, while "into a number" is said
  const items: [string, string][] = [["GET", "70454"], ["POST", "2461856"], ["Aa", "2112"]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>BYTECODE SWITCHES ON INTS</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 300, display: "flex", gap: 24, ...slide(frame, -6, 0, 8) }}>
        {["tableswitch", "lookupswitch"].map((op) => (
          <div key={op} style={{ padding: "16px 26px", borderRadius: 20, background: C.surface, border: `3px solid ${frame >= int ? C.blue : C.border}`,
                                 font: `800 44px "${FONT.mono}"`, color: C.blue }}>{op}</div>
        ))}
      </div>
      {frame >= int && (
        <div style={{ position: "absolute", left: 60, top: 430, transform: `scale(${pop(frame, int)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.blue} size={38}>take an int, nothing else</Pill>
        </div>
      )}
      {items.map(([s, h], n) => {
        const turn = number + n * 5;
        const p = ramp(frame, turn, 8);
        return (
          <Card key={s} x={60} y={560 + n * 170} w={960} h={140} color={p > 0.5 ? HASH : C.border}
                style={{ display: "flex", alignItems: "center", gap: 30, padding: "0 36px", ...slide(frame, javac - 6 + n * 3, 200, 8) }}>
            <span style={{ font: `800 58px "${FONT.mono}"`, color: C.green, width: 260 }}>"{s}"</span>
            <span style={{ font: `800 50px "${FONT.ui}"`, color: C.muted, opacity: p }}>→</span>
            <span style={{ font: `800 62px "${FONT.mono}"`, color: HASH, opacity: p }}>{h}</span>
          </Card>
        );
      })}
      {frame >= hash && (
        <div style={{ position: "absolute", left: 60, top: 1080, transform: `scale(${pop(frame, hash)})`, transformOrigin: "0 50%" }}>
          <Pill color={HASH} size={44}>s.hashCode()</Pill>
        </div>
      )}
      <Sfx at={int} name="pop" volume={0.6} />
      {items.map(([s], n) => <Sfx key={s} at={number + n * 5} name="tick" volume={0.5} />)}
      <Sfx at={hash} name="ding" volume={0.6} />
    </>
  );
};

export const MathScene: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const arithmetic = at(line, "arithmetic"), first = at(line, "first"), second = at(line, "second"), both = at(line, "both"), sum = at(line, "2112");
  const rows: [string, string, string, number][] = [["\"Aa\"", "65 × 31 + 97", "'A' = 65, 'a' = 97", first - 4], ["\"BB\"", "66 × 31 + 66", "'B' = 66", both - 4]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={HASH} size={34}>A HASH CODE IS ARITHMETIC</Pill>
        <div style={{ font: `800 60px "${FONT.mono}"`, color: C.text, marginTop: 34, opacity: ramp(frame, arithmetic - 4, 8) }}>
          31 × <span style={{ color: C.blue }}>first</span> + <span style={{ color: C.purple }}>second</span>
        </div>
      </div>
      {rows.map(([s, f, letters, when], n) => (
        <Card key={s} x={60} y={460 + n * 300} w={960} h={260} color={frame >= sum ? HASH : C.border}
              style={{ padding: "26px 36px", ...slide(frame, when, n ? 200 : -200, 8) }}>
          <div style={{ font: `700 34px "${FONT.mono}"`, color: C.muted }}>{s} · {letters}</div>
          <div style={{ display: "flex", alignItems: "baseline", gap: 26, marginTop: 30 }}>
            <span style={{ font: `800 62px "${FONT.mono}"`, color: C.text }}>{f}</span>
            <span style={{ font: `800 62px "${FONT.mono}"`, color: C.muted }}>=</span>
            <span style={{ font: `800 80px "${FONT.mono}"`, color: HASH, opacity: ramp(frame, n ? sum - 2 : second, 6) }}>2112</span>
          </div>
        </Card>
      ))}
      <Stamp text="SAME HASH" color={HASH} at={sum + 4} x={560} y={1120} rotate={-6} />
      <Sfx at={first - 4} name="whoosh" volume={0.6} />
      <Sfx at={both - 4} name="whoosh" volume={0.6} />
      <Sfx at={sum + 4} name="hit" volume={0.6} />
    </>
  );
};

/** One envelope: a name and a postcode. */
const Envelope: React.FC<{ name: string; x: number; y: number; lit: boolean; rotate?: number }> = ({ name, x, y, lit, rotate = 0 }) => (
  <div style={{ position: "absolute", left: x, top: y, width: 380, height: 220, borderRadius: 14, background: "#f3ead6", transform: `rotate(${rotate}deg)`,
                boxShadow: "0 16px 40px rgba(0,0,0,.5)" }}>
    <svg width={380} height={110} style={{ position: "absolute", left: 0, top: 0 }}>
      <path d="M 0 0 L 190 90 L 380 0" fill="none" stroke="#c9bb9c" strokeWidth={4} />
    </svg>
    <div style={{ position: "absolute", right: 22, top: 16, padding: "4px 12px", borderRadius: 8, border: `3px solid ${HASH}`,
                  font: `800 30px "${FONT.mono}"`, color: "#7a5a10" }}>2112</div>
    <div style={{ position: "absolute", left: 30, bottom: 26, font: `800 52px "${FONT.mono}"`, color: lit ? "#1f7a35" : "#3b2f20",
                  background: lit ? "#3fb95033" : "transparent", borderRadius: 8, padding: "0 10px" }}>To: {name}</div>
  </div>
);

export const Postcode: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const mail = at(line, "mail"), share = at(line, "share"), postman = at(line, "postman"), name = at(line, "name");
  // both envelopes drop into the same pigeonhole on "share"
  const drop = interpolate(frame, [share - 2, share + 12], [0, 1], ease);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE MAIL SORTED BY POSTCODE</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 300, width: 960, height: 120, display: "flex", gap: 16, ...slide(frame, mail - 6, 0, 8) }}>
        {["2111", "2112", "2113"].map((code) => (
          <div key={code} style={{ flex: 1, borderRadius: 14, background: "#1b2230", border: `4px solid ${code === "2112" && frame >= share ? HASH : "#3a465a"}`,
                                   display: "flex", alignItems: "center", justifyContent: "center", font: `800 46px "${FONT.mono}"`,
                                   color: code === "2112" ? HASH : C.muted }}>{code}</div>
        ))}
      </div>
      {/* both land under the 2112 pigeonhole, one above the other, so both names stay readable */}
      <Envelope name="Aa" x={interpolate(drop, [0, 1], [90, 350])} y={interpolate(drop, [0, 1], [700, 450])} rotate={-4 * (1 - drop)} lit={frame >= name} />
      <Envelope name="BB" x={interpolate(drop, [0, 1], [590, 350])} y={interpolate(drop, [0, 1], [760, 700])} rotate={5 * (1 - drop)} lit={frame >= name + 6} />
      {frame >= postman && (
        <div style={{ position: "absolute", left: 60, top: 1000, transform: `scale(${pop(frame, postman)})`, transformOrigin: "0 50%" }}>
          <Pill color={EQ} size={44}>same postcode → read the name</Pill>
        </div>
      )}
      <Sfx at={mail - 6} name="whoosh" volume={0.6} />
      <Sfx at={share} name="tick" />
      <Sfx at={name} name="ding" volume={0.6} />
    </>
  );
};

export const Javap: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const lookup = at(line, "lookupswitch"), equals = at(line, "string.equals"), name = at(line, "name");
  return (
    <>
      <Window title="Check.java" x={40} y={190} w={1000} size={36} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("switch (m) { case \"GET\": … case \"POST\": … }")}</div>
      </Window>
      <Listing title="javap -c Check" x={40} y={370} w={1000} size={32} style={{ ...slide(frame, -2, 0, 8) }} rows={[
        { t: " 5: invokevirtual String.hashCode", at: lookup - 10, color: HASH },
        { t: " 8: lookupswitch {", at: lookup, color: HASH, tint: HASH, tintAt: lookup },
        { t: "        70454: 36      // \"GET\"", at: lookup + 4, color: C.text },
        { t: "      2461856: 50      // \"POST\"", at: lookup + 8, color: C.text },
        { t: "36: ldc \"GET\"", at: equals - 4 },
        { t: "    invokevirtual String.equals", at: equals, color: EQ, tint: EQ, tintAt: equals },
        { t: "50: ldc \"POST\"", at: equals + 4 },
        { t: "    invokevirtual String.equals", at: equals + 6, color: EQ, tint: EQ, tintAt: equals + 6 },
      ]} />
      <div style={{ position: "absolute", left: 60, top: 940, display: "flex", gap: 20 }}>
        {frame >= lookup + 6 && <span style={{ transform: `scale(${pop(frame, lookup + 6)})` }}><Pill color={HASH} size={38}>① hash → slot</Pill></span>}
        {frame >= name - 2 && <span style={{ transform: `scale(${pop(frame, name - 2)})` }}><Pill color={EQ} size={38}>② equals → name</Pill></span>}
      </div>
      <Sfx at={lookup} name="pop" volume={0.6} />
      <Sfx at={equals} name="tick" />
      <Sfx at={name - 2} name="ding" volume={0.6} />
    </>
  );
};

export const Collide: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const both = at(line, "both"), slot = at(line, "slot"), two = at(line, "two"), inside = at(line, "inside");
  return (
    <>
      <Window title="Collide.java" x={40} y={190} w={1000} size={36} style={{ ...slide(frame, both - 8, 0, 8) }}>
        <div>{paintJava("switch (s) { case \"Aa\": … case \"BB\": … }")}</div>
      </Window>
      <Listing title="javap -c Collide" x={40} y={370} w={1000} size={32} style={{ ...slide(frame, both - 4, 0, 8) }} rows={[
        { t: " 5: invokevirtual String.hashCode", color: HASH },
        { t: " 8: lookupswitch {   // 1", color: HASH },
        { t: "         2112: 28", color: C.text, tint: HASH, tintAt: slot },
        { t: "      default: 53 }", color: C.muted },
        { t: "29: ldc \"BB\"", at: two - 4 },
        { t: "    invokevirtual String.equals", at: two - 2, color: EQ, tint: EQ, tintAt: two },
        { t: "43: ldc \"Aa\"", at: two + 2 },
        { t: "    invokevirtual String.equals", at: two + 4, color: EQ, tint: EQ, tintAt: two + 6 },
      ]} />
      {frame >= inside - 2 && (
        <div style={{ position: "absolute", left: 60, top: 940, transform: `scale(${pop(frame, inside - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={EQ} size={44}>one slot, two equals checks</Pill>
        </div>
      )}
      <Sfx at={slot} name="pop" />
      <Sfx at={two} name="tick" />
      <Sfx at={inside - 2} name="ding" volume={0.6} />
    </>
  );
};

export const Second: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const second = at(line, "second"), number = at(line, "number"), runs = at(line, "runs");
  const cards: [string, string, string, string, number][] = [
    ["①", "hashCode()", "find the slot", HASH, -6],
    ["②", "equals()", "confirm the case → case number", EQ, -2],
    ["③", "switch on the number", "0 → \"first\", 1 → \"second\"", C.blue, second - 4]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.blue} size={34}>THREE STEPS</Pill>
      </div>
      {cards.map(([num, title, text, color, when], n) => (
        <Card key={num} x={60} y={300 + n * 250} w={960} h={210} color={n === 2 && frame >= runs ? color : n < 2 ? color : C.border}
              style={{ padding: "26px 36px", ...slide(frame, when, n === 2 ? 200 : 0, 8) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
            <span style={{ font: `800 56px "${FONT.display}"`, color }}>{num}</span>
            <span style={{ font: `800 56px "${FONT.mono}"`, color: C.text }}>{title}</span>
          </div>
          <div style={{ font: `700 38px "${FONT.ui}"`, color: C.muted, marginTop: 16 }}>{text}</div>
        </Card>
      ))}
      <Listing title="javap -c Collide" x={40} y={1060} w={1000} size={30} style={{ ...slide(frame, number - 6, 0, 8) }} rows={[
        { t: "54: lookupswitch { 0: 80, 1: 83, default: 86 }", color: C.blue, tint: C.blue, tintAt: runs },
      ]} />
      <Sfx at={second - 4} name="whoosh" volume={0.6} />
      <Sfx at={number - 6} name="pop" volume={0.6} />
      <Sfx at={runs} name="ding" volume={0.6} />
    </>
  );
};

export const Npe: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const nul = at(line, "null"), crashes = at(line, "crashes"), first = at(line, "first"), hashCode = at(line, "hashcode()");
  return (
    <>
      <Window title="Collide.java" x={40} y={190} w={1000} size={40} style={{ ...slide(frame, nul - 8, 0, 8) }}>
        <div>{paintJava("String missing = null;")}</div>
        <div>{paintJava("pick(missing);   // switch (s)")}</div>
      </Window>
      <Term title="java Collide" x={40} y={450} w={1000} size={32} style={{ ...slide(frame, crashes - 6, 0, 8) }} lines={[
        { t: "Exception in thread \"main\"", at: crashes, color: C.red },
        { t: "java.lang.NullPointerException:", at: crashes + 2, color: C.red },
        { t: "Cannot invoke \"String.hashCode()\"", at: hashCode - 2, color: C.yellow },
        { t: "because \"<local1>\" is null", at: hashCode + 2, color: C.red },
      ]} />
      {frame >= first && (
        <div style={{ position: "absolute", left: 60, top: 820, transform: `scale(${pop(frame, first)})`, transformOrigin: "0 50%" }}>
          <Pill color={HASH} size={42}>step ① calls hashCode() on null</Pill>
        </div>
      )}
      <Sfx at={crashes} name="buzz" />
      <Sfx at={first} name="pop" />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const hash = at(line, "hash"), slot = at(line, "slot"), equals = at(line, "equals"), confirms = at(line, "confirms");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "The hash finds the slot", "a lookupswitch on hashCode()", HASH, hash, slot],
    ["②", "equals confirms the case", "because different Strings can share a hash", EQ, equals - 2, confirms]];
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
      <Sfx at={hash - 6} name="whoosh" volume={0.6} />
      <Sfx at={slot} name="pop" />
      <Sfx at={equals - 8} name="whoosh" volume={0.6} />
      <Sfx at={confirms} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const compile = at(line, "compile"), running = at(line, "running");
  const follow = pop(frame, 4);
  // a loop arrow that keeps going round, and turns green ("machine code") on "running"
  const spin = frame * 9;
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <div style={{ display: "flex", gap: 14 }}>
          {["3.1", "3.2", "3.3", "3.4"].map((p, n) => (
            <span key={p} style={{ transform: `scale(${pop(frame, n * 3)})` }}><Pill color={C.green} size={28}>{p} ✓</Pill></span>
          ))}
        </div>
        <Big size={110} style={{ marginTop: 36, background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 3.5</Big>
        <Big size={70} style={{ marginTop: 20 }}>How do you compile a loop that's <span style={{ color: C.yellow }}>already running?</span></Big>
      </div>
      <svg style={{ position: "absolute", left: 390, top: 680, width: 300, height: 300, ...slide(frame, compile - 6, 0, 8) }}>
        <g transform={`rotate(${spin} 150 150)`}>
          <path d="M 150 30 A 120 120 0 1 1 46 90" fill="none" stroke={frame >= running ? C.green : C.blue} strokeWidth={16} strokeLinecap="round" />
          <polygon points="0,-22 34,0 0,22" fill={frame >= running ? C.green : C.blue} transform="translate(150,30) rotate(0)" />
        </g>
      </svg>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 3.5
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={running} name="whoosh" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const two = at(line, "two"), same = at(line, "same"), not = at(line, "not"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "same hash code", HASH, same], ["B", "different", C.blue, not]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 300, width: 960, display: "flex", justifyContent: "center", gap: 60 }}>
        {["Ab", "BC"].map((s, n) => (
          <div key={s} style={{ transform: `scale(${pop(frame, two - 4 + n * 4)})`, padding: "26px 50px", borderRadius: 28, background: "#0d1117",
                                border: `4px solid ${C.green}`, font: `800 110px "${FONT.mono}"`, color: C.green }}>"{s}"</div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 60, top: 560, font: `800 70px "${FONT.display}"`, color: C.text, opacity: ramp(frame, same - 4, 6) }}>
        Same hash code?
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={700 + n * 190} w={960} h={160} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 36px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 96, height: 96, borderRadius: 48, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 56px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 66px "${FONT.display}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1110, transform: `scale(${pop(frame, comment - 2)})`,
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
