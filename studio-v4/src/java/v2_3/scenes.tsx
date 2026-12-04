// The ten scenes of Java Under the Hood 2.3, "Why doesn't b = b + 1 compile?"
// (content/java/2.3-promotion/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every output is what JDK 17.0.18 printed for
// samples/Promote.java and samples/Compound.java (javac, java, javap -c).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Arrow, Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };

/** byte b = 10; b = b + 1; with a red squiggle under b + 1 once `bad` is on. */
const PromoteCode: React.FC<{ y: number; size?: number; bad: boolean; style?: React.CSSProperties }> = ({ y, size = 54, bad, style }) => (
  <Window title="Promote.java" x={40} y={y} w={1000} size={size} style={style}>
    <div>{paintJava("byte b = 10;")}</div>
    <div>
      {paintJava("b = ")}
      <span style={{ textDecoration: bad ? `underline wavy ${C.red} 5px` : "none", textUnderlineOffset: 14 }}>{paintJava("b + 1")}</span>
      {paintJava(";")}
    </div>
  </Window>
);

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const compile = at(line, "compile");
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={100} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`, transformOrigin: "0 50%" }}>
          Why doesn't this <span style={{ color: C.yellow }}>compile?</span>
        </Big>
      </div>
      <PromoteCode y={560} size={64} bad={frame >= 14} style={{ ...slide(frame, -4, 0, 8) }} />
      <Stamp text="COMPILE ERROR" color={C.red} at={compile} x={540} y={1010} rotate={-7} />
      <Sfx at={14} name="buzz" volume={0.5} />
      <Sfx at={compile} name="hit" volume={0.7} />
    </>
  );
};

export const ErrorScene: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const lossy = at(line, "possible"), int = at(line, "int"), never = at(line, "never");
  return (
    <>
      <PromoteCode y={190} size={46} bad style={{ ...slide(frame, -6, 0, 8) }} />
      <Term title="terminal" x={40} y={500} w={1000} size={30} style={{ ...slide(frame, -2, 0, 8) }} lines={[
        { t: "$ javac Promote.java", at: 0, typed: true },
        { t: "Promote.java:5: error: incompatible types:", at: lossy - 6, color: C.red },
        { t: "possible lossy conversion from int to byte", at: lossy, color: frame >= int ? C.yellow : C.red },
        { t: "        b = b + 1;", at: lossy + 4, color: C.muted },
        { t: "              ^", at: lossy + 4, color: C.red },
      ]} />
      {frame >= never - 2 && (
        <div style={{ position: "absolute", left: 60, top: 920, transform: `scale(${pop(frame, never - 2)})`, transformOrigin: "0 50%" }}>
          <Big size={84}>…but where's the <span style={{ color: C.yellow }}>int?</span></Big>
        </div>
      )}
      <Sfx at={lossy - 6} name="buzz" />
      <Sfx at={never - 2} name="pop" />
    </>
  );
};

export const Promote: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const math = at(line, "math"), byte = at(line, "byte"), int = at(line, "int"), so = at(line, "so");
  const chips: [string, string, number][] = [["byte", "8 bits", byte], ["short", "16 bits", byte + 8], ["char", "16 bits", byte + 16]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>NUMERIC PROMOTION</Pill>
        <Big size={80} style={{ marginTop: 26, opacity: ramp(frame, math - 4, 8) }}>Before any math…</Big>
      </div>
      {chips.map(([name, size, when], n) => {
        const into = interpolate(frame, [int - 2 + n * 3, int + 10 + n * 3], [0, 1], ease);
        return (
          <div key={name} style={{ position: "absolute", left: 80 + n * 320 + into * (400 - 80 - n * 320), top: 460 + into * 330, opacity: frame >= when - 2 ? 1 - into * 0.85 : 0,
                                   transform: `scale(${(frame >= when - 2 ? pop(frame, when - 2) : 0) * (1 - into * 0.5)})` }}>
            <Card x={0} y={0} w={280} h={150} color={C.blue} style={{ textAlign: "center", padding: "22px 0" }}>
              <div style={{ font: `800 56px "${FONT.mono}"`, color: C.text }}>{name}</div>
              <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted, marginTop: 4 }}>{size}</div>
            </Card>
          </div>
        );
      })}
      <Card x={240} y={760} w={600} h={210} color={frame >= int ? C.yellow : C.border}
            style={{ textAlign: "center", padding: "30px 0", ...slide(frame, int - 10, 0, 8), boxShadow: frame >= int + 12 ? `0 0 50px ${C.yellow}66` : undefined }}>
        <div style={{ font: `800 100px "${FONT.mono}"`, color: C.yellow }}>int</div>
        <div style={{ font: `700 28px "${FONT.mono}"`, color: C.muted }}>32 bits</div>
      </Card>
      {frame >= so - 2 && (
        <div style={{ position: "absolute", left: 60, top: 1030, display: "flex", alignItems: "center", gap: 24, transform: `scale(${pop(frame, so - 2)})`,
                      transformOrigin: "0 50%", font: `800 64px "${FONT.mono}"` }}>
          <span>{paintJava("b + 1")}</span><span style={{ color: C.muted }}>→</span><span style={{ color: C.yellow }}>int</span>
        </div>
      )}
      {chips.map(([name, , when]) => <Sfx key={name} at={when - 2} name="pop" volume={0.6} />)}
      <Sfx at={int + 4} name="whoosh" volume={0.6} />
      <Sfx at={so - 2} name="ding" volume={0.6} />
    </>
  );
};

export const Why: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const one = at(line, "one"), room = at(line, "room"), iadd = at(line, "iadd"), no = at(line, "no");
  const filled = Math.floor(interpolate(frame, [one, room + 20], [0, 256], clamp));
  const CELL = 52, X0 = 124, Y0 = 380;
  const IADD = 0x60; // iadd's opcode, 96
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60, display: "flex", alignItems: "baseline", gap: 24 }}>
        <Big size={96}>{filled}</Big>
        <span style={{ font: `800 44px "${FONT.ui}"`, color: C.muted }}>possible instructions: 1 byte each</span>
      </div>
      {Array.from({ length: 256 }, (_, k) => {
        const on = k < filled;
        const isIadd = k === IADD && frame >= iadd - 2;
        return (
          <div key={k} style={{ position: "absolute", left: X0 + (k % 16) * CELL, top: Y0 + Math.floor(k / 16) * CELL, width: CELL - 6, height: CELL - 6,
                                borderRadius: 8, background: isIadd ? C.green : on ? `${C.blue}55` : C.raised,
                                boxShadow: isIadd ? `0 0 30px ${C.green}` : "none" }} />
        );
      })}
      {frame >= iadd - 2 && (
        <div style={{ position: "absolute", left: X0 + (IADD % 16) * CELL - 40, top: Y0 + Math.floor(IADD / 16) * CELL - 70, transform: `scale(${pop(frame, iadd - 2)})` }}>
          <Pill color={C.green} size={34}>iadd ✓</Pill>
        </div>
      )}
      {frame >= no - 2 && (
        <div style={{ position: "absolute", left: 60, top: Y0 + 16 * CELL + 40, display: "flex", gap: 20, transform: `scale(${pop(frame, no - 2)})`, transformOrigin: "0 50%" }}>
          {["byte add", "short add", "char add"].map((t) => (
            <span key={t} style={{ font: `800 44px "${FONT.mono}"`, color: C.red, textDecoration: `line-through ${C.red} 5px`, background: C.raised,
                                   borderRadius: 14, padding: "10px 20px" }}>{t}</span>
          ))}
        </div>
      )}
      <Sfx at={one} name="tick" />
      <Sfx at={iadd - 2} name="ding" volume={0.6} />
      <Sfx at={no - 2} name="buzz" volume={0.7} />
    </>
  );
};

/** A coffee cup seen from the side: `fill` 0..1 of `color`, with a label. */
const Cup: React.FC<{ x: number; y: number; w: number; h: number; label: string; sub: string; fill: number; color: string; spill?: number }> =
  ({ x, y, w, h, label, sub, fill, color, spill = 0 }) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: h + 110 }}>
      <svg width={w} height={h} viewBox={`0 0 ${w} ${h}`} style={{ overflow: "visible" }}>
        <defs>
          <clipPath id={`cup-${label}`}><path d={`M 0 0 L ${w} 0 L ${w * 0.85} ${h} L ${w * 0.15} ${h} Z`} /></clipPath>
        </defs>
        <rect x={0} y={h * (1 - fill)} width={w} height={h * fill} fill={color} clipPath={`url(#cup-${label})`} opacity={0.85} />
        <path d={`M 0 0 L ${w * 0.15} ${h} L ${w * 0.85} ${h} L ${w} 0`} fill="none" stroke={C.text} strokeWidth={8} strokeLinejoin="round" />
        {spill > 0 && <path d={`M ${w} 4 q 30 ${40 * spill} 20 ${140 * spill}`} fill="none" stroke={color} strokeWidth={22} strokeLinecap="round" opacity={0.85} />}
      </svg>
      <div style={{ textAlign: "center", font: `800 48px "${FONT.mono}"`, color: C.text, marginTop: 16 }}>{label}</div>
      <div style={{ textAlign: "center", font: `700 26px "${FONT.mono}"`, color: C.muted }}>{sub}</div>
    </div>
  );

export const Cups: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const large = at(line, "large"), order = at(line, "order"), still = at(line, "still");
  const pour = interpolate(frame, [still - 4, still + 20], [0, 1], ease);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE A CAFÉ WITH ONLY LARGE CUPS</Pill>
      </div>
      <Cup x={120} y={560} w={230} h={260} label="byte" sub="your order: small" fill={frame >= order ? 0.9 * (1 - pour) : 0} color={C.amber} />
      <Cup x={560} y={380} w={400} h={460} label="int" sub="the only cup they have" fill={0.22 * pour} color={C.amber} />
      <Arrow a={[380, 640]} b={[540, 640]} color={C.yellow} progress={ramp(frame, still - 6, 10)} label="poured in" />
      {frame >= large - 4 && (
        <div style={{ position: "absolute", left: 560, top: 300, transform: `scale(${pop(frame, large - 4)})` }}>
          <Pill color={C.yellow} size={36}>only large</Pill>
        </div>
      )}
      <Sfx at={order} name="pop" />
      <Sfx at={still - 4} name="whoosh" volume={0.6} />
    </>
  );
};

export const Compound: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const compile = at(line, "compile"), hides = at(line, "hides"), javap = at(line, "javap"), i2b = at(line, "i2b");
  return (
    <>
      <Window title="Compound.java" x={40} y={190} w={1000} size={54} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("byte b = 10;")}</div>
        <div style={{ background: frame >= compile ? `${C.green}22` : "transparent" }}>{paintJava("b += 1;")}{frame >= compile ? <span style={{ color: C.green }}>   ✓ compiles</span> : null}</div>
      </Window>
      {frame >= hides - 2 && (
        <div style={{ position: "absolute", left: 60, top: 470, transform: `scale(${pop(frame, hides - 2)})`, transformOrigin: "0 50%",
                      font: `800 50px "${FONT.mono}"`, color: C.text }}>
          = b = <span style={{ color: C.yellow }}>(byte)</span> (b + 1)
        </div>
      )}
      <Term title="javap -c Compound" x={40} y={590} w={1000} size={34} style={{ ...slide(frame, javap - 8, 0, 8) }} lines={[
        { t: "3: iload_1", at: javap - 4, color: C.muted },
        { t: "4: iconst_1", at: javap - 2, color: C.muted },
        { t: "5: iadd", at: javap, color: C.muted },
        { t: "6: i2b        <- the hidden cast", at: i2b - 4, color: C.yellow },
        { t: "7: istore_1", at: i2b, color: C.muted },
      ]} />
      <Sfx at={compile} name="ding" volume={0.6} />
      <Sfx at={hides - 2} name="pop" />
      <Sfx at={i2b - 4} name="hit" volume={0.6} />
    </>
  );
};

export const Danger: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const plus = at(line, "c"), gives = at(line, "gives"), fifty = at(line, "54"), no = at(line, "no");
  const chop = interpolate(frame, [gives, fifty - 2], [0, 1], { ...clamp, easing: (x) => x * x });
  return (
    <>
      <Window title="Compound.java" x={40} y={190} w={1000} size={54} style={{ ...slide(frame, -6, 0, 8) }}>
        <div>{paintJava("byte c = 10;")}</div>
        <div style={{ opacity: frame >= plus - 4 ? 1 : 0.2 }}>{paintJava("c += 300;")}</div>
      </Window>
      <div style={{ position: "absolute", left: 60, top: 500, font: `800 50px "${FONT.mono}"`, color: C.text, opacity: ramp(frame, plus, 8) }}>
        10 + 300 = 310 = <span style={{ color: C.red, opacity: 1 - chop, display: "inline-block", transform: `translateY(${chop * 120}px) rotate(${chop * -30}deg)` }}>1</span>
        <span style={{ color: C.yellow }}> 0011 0110</span>
      </div>
      <div style={{ position: "absolute", left: 60, top: 600, font: `700 32px "${FONT.ui}"`, color: C.muted, opacity: ramp(frame, gives, 8) }}>
        a byte keeps the low 8 bits; the 9th spills over
      </div>
      {frame >= fifty - 2 && (
        <div style={{ position: "absolute", left: 60, top: 720, display: "flex", alignItems: "baseline", gap: 30, transform: `scale(${pop(frame, fifty - 2)})`,
                      transformOrigin: "0 50%" }}>
          <span style={{ font: `800 80px "${FONT.mono}"`, color: C.text }}>c =</span>
          <span style={{ font: `800 200px "${FONT.mono}"`, color: C.red, lineHeight: 1 }}>54</span>
        </div>
      )}
      <Stamp text="NO ERROR" color={C.red} at={no} x={700} y={1080} rotate={-7} />
      <Sfx at={plus} name="pop" />
      <Sfx at={fifty - 2} name="buzz" />
      <Sfx at={no} name="hit" volume={0.6} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const int = at(line, "int"), compiles = at(line, "compiles"), silently = at(line, "silently");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "b + 1 is an int", "byte, short and char become int before any math", C.yellow, int - 10, int],
    ["②", "+= casts back", "a hidden (byte): i2b in the bytecode, and no warning", C.red, compiles - 6, silently]];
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
            <span style={{ font: `800 70px "${FONT.mono}"`, color: C.text }}>{title}</span>
          </div>
          <div style={{ font: `700 42px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 24 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={int - 16} name="whoosh" volume={0.6} />
      <Sfx at={int} name="pop" />
      <Sfx at={compiles - 12} name="whoosh" volume={0.6} />
      <Sfx at={silently} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const isnt = at(line, "isn't"), every = at(line, "every");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 2.4</Big>
        <div style={{ font: `800 110px "${FONT.mono}"`, color: C.text, marginTop: 30 }}>0.1 + 0.2</div>
        <div style={{ font: `800 110px "${FONT.mono}"`, color: C.red, opacity: ramp(frame, isnt - 4, 8) }}>≠ 0.3</div>
      </div>
      <Term title="jshell" x={40} y={720} w={1000} size={36} style={{ ...slide(frame, isnt, 0, 8) }} lines={[
        { t: "jshell> 0.1 + 0.2", at: isnt, typed: true },
        { t: "$1 ==> 0.30000000000000004", at: isnt + 10, color: C.red },
      ]} />
      {frame >= every - 2 && (
        <div style={{ position: "absolute", left: 60, top: 990, transform: `scale(${pop(frame, every - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={40}>in every language</Pill>
        </div>
      )}
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 2.4
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={isnt + 10} name="buzz" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const print = at(line, "print"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "B", C.blue, print - 2], ["B", "66", C.purple, print + 4], ["C", "A1", C.amber, print + 10]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 34, borderRadius: 22, background: "#0d1117", border: `3px solid ${C.border}`, padding: "22px 30px",
                      font: `700 44px "${FONT.mono}"`, ...slide(frame, -6, 0, 8) }}>
          {paintJava("System.out.println(")}<span style={{ color: C.green }}>'A'</span>{paintJava(" + 1);")}
        </div>
        <Big size={80} style={{ marginTop: 30 }}>prints…</Big>
      </div>
      {opts.map(([key, name, color, when]) => (
        <Card key={key} x={60} y={600 + ["A", "B", "C"].indexOf(key) * 180} w={960} h={150} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 36px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 90, height: 90, borderRadius: 45, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 54px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 72px "${FONT.mono}"`, color: C.text }}>{name}</span>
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
