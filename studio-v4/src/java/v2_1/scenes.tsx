// The nine scenes of Java Under the Hood 2.1, "Why does a byte go down to -128, but only up to 127?"
// (content/java/2.1-byte-range/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every bit pattern is what JDK 17.0.18 printed for
// samples/Bytes.java.
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };
const POS = C.green, NEG = C.red;

/** A row of bits in boxes, `on` lighting a box; `color` per bit. */
const Bits: React.FC<{ bits: string; size?: number; color?: (n: number) => string; style?: React.CSSProperties }> =
  ({ bits, size = 70, color = () => C.text, style }) => (
    <div style={{ display: "flex", gap: size * 0.12, ...style }}>
      {bits.split("").map((b, n) => (
        <div key={n} style={{ width: size, height: size * 1.25, borderRadius: size * 0.18, background: C.raised, border: `3px solid ${C.border}`,
                              display: "flex", alignItems: "center", justifyContent: "center", font: `800 ${size * 0.72}px "${FONT.mono}"`,
                              color: color(n), marginLeft: n === 4 ? size * 0.3 : 0 }}>{b}</div>
      ))}
    </div>
  );

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const min = at(line, "128"), max = at(line, "127");
  const draw = interpolate(frame, [0, 18], [0, 1], ease);
  const ghost = frame >= max + 8;
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={100} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`, transformOrigin: "0 50%" }}>
          Why does a <span style={{ color: C.yellow }}>byte</span> stop at 127?
        </Big>
      </div>
      {/* the number line: drawn out from 0 at frame 0; -128 on the left, 127 on the right, and no room for +128 */}
      <div style={{ position: "absolute", left: 150, top: 760, width: 640, height: 260 }}>
        <div style={{ position: "absolute", left: 320 - 320 * draw, width: 640 * draw, top: 100, height: 10, borderRadius: 5, background: BRAND }} />
        {([[0, "-128", min, NEG], [0.5, "0", 0, C.text], [1, "127", max, POS]] as const).map(([p, t, when, color]) => (
          <div key={t} style={{ position: "absolute", left: p * 640, top: 70, transform: `translateX(-50%) scale(${frame >= when ? pop(frame, when) : 0.7})`,
                                opacity: frame >= when - 2 ? 1 : 0.35, textAlign: "center" }}>
            <div style={{ width: 36, height: 36, margin: "12px auto 0", borderRadius: 18, background: color }} />
            <div style={{ font: `800 76px "${FONT.mono}"`, color, marginTop: 24 }}>{t}</div>
            <div style={{ font: `700 34px "${FONT.mono}"`, color: C.muted, marginTop: 10, whiteSpace: "nowrap",
                          opacity: frame >= when + 6 ? 1 : 0 }}>{{ "-128": "1000 0000", "0": "0000 0000", "127": "0111 1111" }[t]}</div>
          </div>
        ))}
      </div>
      <div style={{ position: "absolute", left: 880, top: 818, width: 150, height: 150, borderRadius: 26, border: `5px dashed ${ghost ? C.yellow : C.border}`,
                    display: "flex", alignItems: "center", justifyContent: "center", font: `800 40px "${FONT.mono}"`, color: C.yellow,
                    opacity: ramp(frame, max + 4, 8) }}>+128?</div>
      <Sfx at={min} name="pop" />
      <Sfx at={max} name="pop" />
      <Sfx at={max + 8} name="buzz" volume={0.6} />
    </>
  );
};

export const Wrong: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const sign = at(line, "sign"), wrong = at(line, "wrong"), zeros = at(line, "zeros");
  const rows: [string, string, string][] = [["0 000 0000", "+0", POS], ["1 000 0000", "-0", NEG]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Big size={78}>"One bit is the sign"</Big>
        <div style={{ font: `700 34px "${FONT.ui}"`, color: C.muted, marginTop: 14 }}>sign and magnitude: 1 bit for the sign, 7 for the size</div>
      </div>
      {rows.map(([bits, value, color], n) => (
        <Card key={bits} x={60} y={470 + n * 210} w={960} h={170} color={frame >= zeros ? color : C.border}
              style={{ display: "flex", alignItems: "center", gap: 40, padding: "0 40px", ...slide(frame, sign - 6 + n * 6, n ? 200 : -200, 8) }}>
          <span style={{ font: `800 62px "${FONT.mono}"`, color: C.text }}>
            <span style={{ color }}>{bits[0]}</span>{bits.slice(1)}
          </span>
          <span style={{ font: `800 80px "${FONT.mono}"`, color, marginLeft: "auto" }}>{value}</span>
        </Card>
      ))}
      {frame >= zeros && (
        <div style={{ position: "absolute", left: 60, top: 920, transform: `scale(${pop(frame, zeros)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={48}>two zeros? range -127 to +127</Pill>
        </div>
      )}
      <Stamp text="WRONG REASON" color={C.red} at={wrong} x={540} y={600} rotate={-7} />
      <Sfx at={sign - 6} name="pop" volume={0.6} />
      <Sfx at={wrong} name="buzz" />
      <Sfx at={zeros} name="pop" />
    </>
  );
};

/** One digit wheel of an odometer, rolling from `from` to `to` (as `p` goes 0 → 1); backwards when `back`. */
const Digit: React.FC<{ from: string; to: string; p: number; back: boolean; size: number; color?: string }> =
  ({ from, to, p, back, size, color = C.text }) => {
    const h = size * 1.3;
    // rolling back, the new digit comes down from above; forwards, it comes up from below
    const dir = back ? 1 : -1;
    return (
      <div style={{ position: "relative", width: size * 0.82, height: h, overflow: "hidden", borderRadius: size * 0.12,
                    background: "linear-gradient(#0b0e14, #1d2533 50%, #0b0e14)", border: `3px solid ${C.border}` }}>
        {[[from, p * dir * h], [to, (p - 1) * dir * h]].map(([d, y], n) => (
          <div key={n} style={{ position: "absolute", left: 0, right: 0, top: 0, height: h, transform: `translateY(${y}px)`, display: "flex",
                                alignItems: "center", justifyContent: "center", font: `800 ${size * 0.86}px "${FONT.mono}"`, color }}>{d}</div>
        ))}
      </div>
    );
  };

export const Odometer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const two = at(line, "two's"), odo = at(line, "odometer"), roll = at(line, "roll"), nines = at(line, "nines");
  const p = interpolate(frame, [roll + 6, roll + 26], [0, 1], ease);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE A CAR'S ODOMETER</Pill>
        <div style={{ opacity: ramp(frame, two - 4, 8), marginTop: 30 }}>
          <Big size={90} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>Two's complement</Big>
        </div>
      </div>
      <Card x={90} y={540} w={900} h={360} color={C.border} style={{ padding: "40px 50px", ...slide(frame, odo - 10, 0, 10), borderRadius: 40 }}>
        <div style={{ font: `700 30px "${FONT.mono}"`, color: C.muted, marginBottom: 20 }}>km</div>
        <div style={{ display: "flex", gap: 16, justifyContent: "center" }}>
          {[0, 1, 2, 3, 4].map((n) => <Digit key={n} from="0" to="9" p={p} back size={170} color={p > 0.5 ? C.red : C.text} />)}
        </div>
      </Card>
      {frame >= roll && frame < nines && (
        <div style={{ position: "absolute", left: 90, top: 930, transform: `scale(${pop(frame, roll)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.amber} size={44}>roll it back one ↺</Pill>
        </div>
      )}
      {frame >= nines && (
        <div style={{ position: "absolute", left: 90, top: 930, display: "flex", alignItems: "center", gap: 30, transform: `scale(${pop(frame, nines)})`,
                      transformOrigin: "0 50%" }}>
          <Big size={110} color={C.red}>99999 = -1</Big>
        </div>
      )}
      <Sfx at={odo - 10} name="whoosh" volume={0.6} />
      {[0, 1, 2, 3, 4].map((n) => <Sfx key={n} at={roll + 6 + n * 4} name="tick" volume={0.6} />)}
      <Sfx at={nines} name="ding" volume={0.7} />
    </>
  );
};

export const Binary: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const minus = at(line, "minus"), eight = at(line, "eight"), that = at(line, "that's");
  const p = interpolate(frame, [minus + 2, eight + 4], [0, 1], ease);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>THE SAME, IN 8 BITS</Pill>
        <Big size={90} style={{ marginTop: 30 }}>0 - 1 = ?</Big>
      </div>
      <Card x={60} y={520} w={960} h={290} color={C.border} style={{ padding: "50px 30px", borderRadius: 40, ...slide(frame, -6, 0, 8) }}>
        <div style={{ display: "flex", gap: 10, justifyContent: "center" }}>
          {Array.from({ length: 8 }, (_, n) => (
            <div key={n} style={{ marginLeft: n === 4 ? 26 : 0 }}><Digit from="0" to="1" p={p} back size={118} color={p > 0.5 ? C.red : C.text} /></div>
          ))}
        </div>
      </Card>
      {frame >= that - 2 && (
        <div style={{ position: "absolute", left: 60, top: 880, display: "flex", alignItems: "baseline", gap: 30,
                      transform: `scale(${pop(frame, that - 2)})`, transformOrigin: "0 50%" }}>
          <span style={{ font: `800 64px "${FONT.mono}"`, color: C.red }}>1111 1111</span>
          <span style={{ font: `800 64px "${FONT.display}"`, color: C.text }}>=</span>
          <span style={{ font: `800 110px "${FONT.mono}"`, color: C.red }}>-1</span>
        </div>
      )}
      {Array.from({ length: 8 }, (_, n) => <Sfx key={n} at={minus + 2 + n * 3} name="tick" volume={0.45} />)}
      <Sfx at={that - 2} name="ding" volume={0.7} />
    </>
  );
};

// the wheel of all 256 patterns, read as unsigned 0..255 clockwise from the top: 0..127 on the right
// (0 and the positives), 128..255 on the left (-128..-1)
const CX = 540, CY = 800, R = 300;
const angle = (k: number) => (k / 256) * Math.PI * 2 - Math.PI / 2;
const point = (k: number, r: number): [number, number] => [CX + Math.cos(angle(k)) * r, CY + Math.sin(angle(k)) * r];

export const Wheel: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const patterns = at(line, "256"), half = at(line, "half"), min = at(line, "128"), zero = at(line, "zero"), top = at(line, "top");
  const drawn = Math.floor(interpolate(frame, [0, patterns + 20], [0, 256], clamp));
  const negLit = frame >= half;
  const labels: [number, string, string, string, number][] = [
    [0, "0", "0000 0000", C.yellow, zero], [116, "127", "0111 1111", POS, top], [140, "-128", "1000 0000", NEG, min],
    [232, "-1", "1111 1111", NEG, half + 10]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60, display: "flex", alignItems: "baseline", gap: 24 }}>
        <Big size={110}>{Math.min(drawn, 256)}</Big>
        <span style={{ font: `800 50px "${FONT.ui}"`, color: C.muted }}>patterns in 8 bits</span>
      </div>
      <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
        {Array.from({ length: drawn }, (_, k) => {
          const neg = k >= 128;
          const [x1, y1] = point(k, R - 26), [x2, y2] = point(k, R + 26);
          const color = neg ? (negLit ? NEG : C.muted) : k === 0 && frame >= zero ? C.yellow : frame >= top ? POS : C.muted;
          return <line key={k} x1={x1} y1={y1} x2={x2} y2={y2} stroke={color} strokeWidth={k === 0 && frame >= zero ? 12 : 4} strokeLinecap="round" />;
        })}
      </svg>
      <div style={{ position: "absolute", left: CX - 210, top: CY - 110, width: 420, textAlign: "center" }}>
        {negLit && (
          <div style={{ transform: `scale(${pop(frame, half)})` }}>
            <div style={{ font: `800 40px "${FONT.mono}"`, color: NEG }}>1xxx xxxx</div>
            <div style={{ font: `700 30px "${FONT.ui}"`, color: C.text, marginTop: 6 }}>128 negatives</div>
          </div>
        )}
        {frame >= zero && (
          <div style={{ marginTop: 26, transform: `scale(${pop(frame, zero)})` }}>
            <div style={{ font: `800 40px "${FONT.mono}"`, color: POS }}>0xxx xxxx</div>
            <div style={{ font: `700 30px "${FONT.ui}"`, color: C.text, marginTop: 6 }}>zero + 127 positives</div>
          </div>
        )}
      </div>
      {labels.map(([k, value, bits, color, when]) => {
        if (frame < when - 2) return null;
        const [x, y] = point(k, R + 110);
        return (
          <div key={value} style={{ position: "absolute", left: x, top: y, transform: `translate(-50%, -50%) scale(${pop(frame, when - 2)})`, textAlign: "center" }}>
            <div style={{ font: `800 60px "${FONT.mono}"`, color }}>{value}</div>
            <div style={{ font: `700 24px "${FONT.mono}"`, color: C.muted }}>{bits}</div>
          </div>
        );
      })}
      <Sfx at={patterns} name="tick" />
      <Sfx at={half} name="whoosh" volume={0.6} />
      <Sfx at={min - 2} name="pop" />
      <Sfx at={zero - 2} name="pop" />
      <Sfx at={top - 2} name="ding" volume={0.7} />
    </>
  );
};

export const Adder: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const plus = at(line, "5", 2), adder = at(line, "adder"), ninth = at(line, "ninth"), falls = at(line, "falls"), zero = at(line, "zero");
  // the carry ripples from the rightmost column to the left while "uses the same adder" is said
  const ripple = Math.floor(interpolate(frame, [adder - 24, adder + 4], [0, 9], clamp));
  const drop = interpolate(frame, [falls - 2, falls + 14], [0, 1], { ...clamp, easing: (x) => x * x });
  const SIZE = 72;
  const result = "100000000";
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.green} size={34}>THE PAYOFF</Pill>
        <Big size={84} style={{ marginTop: 26 }}>5 + (-5), one adder</Big>
      </div>
      <div style={{ position: "absolute", left: 120, top: 430 }}>
        {([["0000 0101", "5", POS, 0], ["1111 1011", "-5", NEG, plus]] as const).map(([bits, v, color, when], n) => (
          <div key={v} style={{ display: "flex", alignItems: "center", gap: 30, marginBottom: 20, marginLeft: SIZE + 8, ...slide(frame, when - 6, 200, 8) }}>
            <Bits bits={bits.replace(" ", "")} size={SIZE} color={() => color} />
            <span style={{ font: `800 60px "${FONT.mono}"`, color, width: 120 }}>{v}</span>
            {n === 1 && <span style={{ position: "absolute", left: -70, font: `800 70px "${FONT.mono}"`, color: C.muted }}>+</span>}
          </div>
        ))}
        <div style={{ height: 8, width: 9 * (SIZE * 1.12) + SIZE * 0.3, background: C.text, borderRadius: 4, margin: "10px 0 24px" }} />
        <div style={{ display: "flex", gap: SIZE * 0.12 }}>
          {result.split("").map((b, n) => {
            const shown = n >= 9 - ripple;
            const ninthBit = n === 0;
            return (
              <div key={n} style={{ width: SIZE, height: SIZE * 1.25, borderRadius: SIZE * 0.18, background: C.raised,
                                    border: `3px solid ${ninthBit && shown ? NEG : C.border}`, display: "flex", alignItems: "center", justifyContent: "center",
                                    font: `800 ${SIZE * 0.72}px "${FONT.mono}"`, color: ninthBit ? NEG : C.yellow, opacity: shown ? (ninthBit ? 1 - drop : 1) : 0,
                                    marginLeft: n === 5 ? SIZE * 0.3 : 0,
                                    transform: ninthBit ? `translateY(${drop * 420}px) rotate(${drop * -40}deg)` : "none" }}>{b}</div>
            );
          })}
        </div>
      </div>
      {frame >= ninth - 2 && frame < zero && (
        <div style={{ position: "absolute", left: 60, top: 1010, transform: `scale(${pop(frame, ninth - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={NEG} size={42}>the 9th bit doesn't fit</Pill>
        </div>
      )}
      {frame >= zero - 2 && (
        <div style={{ position: "absolute", left: 600, top: 960, transform: `scale(${pop(frame, zero - 2)})` }}>
          <Big size={150} color={C.yellow}>= 0</Big>
        </div>
      )}
      {Array.from({ length: 9 }, (_, n) => <Sfx key={n} at={adder - 24 + n * 3} name="tick" volume={0.45} />)}
      <Sfx at={falls} name="whoosh" volume={0.6} />
      <Sfx at={zero - 2} name="ding" volume={0.7} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const two = at(line, "two's"), one = at(line, "one"), slot = at(line, "slot"), side = at(line, "side");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "One zero", "no +0 and -0, unlike sign and magnitude", C.yellow, two, one],
    ["②", "Zero is non-negative", "so 0xxx xxxx holds 0 to 127, and 1xxx xxxx holds -1 to -128", POS, slot - 10, side]];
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
            <span style={{ font: `800 74px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>{title}</span>
          </div>
          <div style={{ font: `700 42px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 22 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={two - 6} name="whoosh" volume={0.6} />
      <Sfx at={one} name="pop" />
      <Sfx at={slot - 16} name="whoosh" volume={0.6} />
      <Sfx at={side} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const views = at(line, "views"), count = at(line, "count");
  const n = Math.round(interpolate(frame, [4, count], [1_900_000_000, 2_147_483_647], { ...clamp, easing: (x) => 1 - (1 - x) ** 4 }));
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 2.2</Big>
        <Big size={70} style={{ marginTop: 26 }}>One video got more views than a Java <span style={{ color: C.yellow }}>int</span> can count.</Big>
      </div>
      <Card x={60} y={640} w={960} h={300} color={frame >= count ? C.red : C.border} style={{ padding: "34px 40px", ...slide(frame, views - 10, 0, 8) }}>
        <div style={{ font: `700 30px "${FONT.mono}"`, color: C.muted }}>views</div>
        <div style={{ font: `800 104px "${FONT.mono}"`, color: frame >= count ? C.red : C.text, marginTop: 10 }}>{n.toLocaleString("en-US")}</div>
        <div style={{ font: `700 32px "${FONT.mono}"`, color: C.yellow, marginTop: 8, opacity: ramp(frame, count - 2, 6) }}>= Integer.MAX_VALUE</div>
      </Card>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 2.2
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={count} name="buzz" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const plus = at(line, "b++"), now = at(line, "now"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "128", C.blue, now - 2], ["B", "-128", C.purple, now + 4], ["C", "compile error", C.amber, now + 10]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 34, borderRadius: 22, background: "#0d1117", border: `3px solid ${C.border}`, padding: "22px 30px",
                      font: `700 54px/1.4 "${FONT.mono}"`, ...slide(frame, -6, 0, 8) }}>
          <div>{paintJava("byte b = 127;")}</div>
          <div style={{ opacity: frame >= plus - 4 ? 1 : 0.2 }}>{paintJava("b++;")}</div>
        </div>
        <Big size={80} style={{ marginTop: 30 }}>What's <span style={{ color: C.yellow, fontFamily: FONT.mono }}>b</span> now?</Big>
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={680 + n * 170} w={960} h={140} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 36px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 90, height: 90, borderRadius: 45, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 54px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 66px "${n < 2 ? FONT.mono : FONT.display}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1200, transform: `scale(${pop(frame, comment - 2)})`,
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
