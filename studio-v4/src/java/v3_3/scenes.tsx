// The eleven scenes of Java Under the Hood 3.3, "Can adding one case change how your switch runs?"
// (content/java/3.3-switch-jump/script.yaml). Each scene runs from its line's start until the next line
// starts and times its beats to its line's words. Every javap line is what JDK 17.0.18 printed for
// samples/Days.java, and the costs are javac's own (Gen.visitSwitch: space + 3 × time).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Window, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };
const TABLE = C.blue, LOOKUP = C.amber;

/** A rounded chip holding one case value. */
const Chip: React.FC<{ v: string; color: string; w?: number; h?: number; size?: number; dim?: boolean; style?: React.CSSProperties }> =
  ({ v, color, w = 84, h = 84, size = 40, dim = false, style }) => (
    <div style={{ width: w, height: h, borderRadius: 18, border: `4px solid ${color}`, background: dim ? "transparent" : `${color}22`, display: "flex",
                  alignItems: "center", justifyContent: "center", font: `800 ${size}px "${FONT.mono}"`, color: dim ? C.border : C.text,
                  borderColor: dim ? C.border : color, boxSizing: "border-box", flex: "none", ...style }}>{v}</div>
  );

/** The instruction javac picked, flipping from one to the other at `flipAt`. */
const Picked: React.FC<{ x: number; y: number; flipAt: number; size?: number }> = ({ x, y, flipAt, size = 70 }) => {
  const frame = useCurrentFrame();
  const flip = interpolate(frame, [flipAt - 6, flipAt + 6], [0, 180], ease);
  const back = flip > 90;
  return (
    <div style={{ position: "absolute", left: x, top: y, width: 1080 - 2 * x, height: size * 2.2, perspective: 1200 }}>
      <div style={{ width: "100%", height: "100%", borderRadius: 26, border: `4px solid ${back ? LOOKUP : TABLE}`, background: "#0d1117", display: "flex",
                    alignItems: "center", justifyContent: "center", transform: `rotateX(${flip}deg)` }}>
        <div style={{ transform: back ? "rotateX(180deg)" : "none", font: `800 ${size}px "${FONT.mono}"`, color: back ? LOOKUP : TABLE }}>
          {back ? "lookupswitch" : "tableswitch"}
        </div>
      </div>
    </div>
  );
};

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const one = at(line, "one"), javap = at(line, "javap");
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={88} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`, transformOrigin: "0 50%" }}>
          Can <span style={{ color: C.yellow }}>one more case</span> change your switch?
        </Big>
      </div>
      {/* cases 1 to 10 pop in from frame 0, then case 1000000 drops in on "one" */}
      <div style={{ position: "absolute", left: 60, top: 590, width: 900, display: "flex", flexWrap: "wrap", gap: 14 }}>
        {Array.from({ length: 10 }, (_, k) => (
          <div key={k} style={{ transform: `scale(${pop(frame, k * 2)})` }}><Chip v={`${k + 1}`} color={TABLE} w={160} /></div>
        ))}
        <div style={{ transform: `scale(${frame >= one ? pop(frame, one) : 0})` }}><Chip v="1000000" color={LOOKUP} w={340} /></div>
      </div>
      <Picked x={60} y={920} flipAt={javap} size={64} />
      {Array.from({ length: 10 }, (_, k) => <Sfx key={k} at={k * 2} name="tick" volume={0.35} />)}
      <Sfx at={one} name="pop" />
      <Sfx at={javap - 6} name="whoosh" volume={0.6} />
    </>
  );
};

/** Ten jump-table slots, two rows of five: case number on top, its bytecode target below. */
const TARGETS = [56, 59, 62, 65, 68, 71, 74, 77, 80, 83];
const Slots: React.FC<{ y: number; shownFrom: number; lit?: number; litAt?: number }> = ({ y, shownFrom, lit = -1, litAt = 1e9 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {TARGETS.map((t, k) => {
        const on = k === lit && frame >= litAt;
        return (
          <div key={k} style={{ position: "absolute", left: 60 + (k % 5) * 192, top: y + Math.floor(k / 5) * 210, width: 172, height: 186, borderRadius: 22,
                                border: `4px solid ${on ? C.yellow : TABLE}`, background: on ? `${C.yellow}26` : C.surface, textAlign: "center",
                                transform: `scale(${pop(frame, shownFrom + k * 2)})`, boxShadow: on ? `0 0 40px ${C.yellow}` : "none" }}>
            <div style={{ font: `800 64px "${FONT.mono}"`, color: on ? C.yellow : C.text, marginTop: 18 }}>{k + 1}</div>
            <div style={{ font: `700 30px "${FONT.mono}"`, color: C.muted, marginTop: 6 }}>→ {t}</div>
          </div>
        );
      })}
    </>
  );
};

export const Dense: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const table = at(line, "tableswitch"), row = at(line, "row"), one = at(line, "one");
  return (
    <>
      <Window title="javap -c Days" x={40} y={190} w={1000} size={44} style={{ ...slide(frame, -6, 0, 8) }}>
        <div style={{ color: TABLE, opacity: ramp(frame, table - 4, 6) }}>1: tableswitch {"{"} <span style={{ color: C.muted }}>// 1 to 10</span></div>
      </Window>
      <Slots y={430} shownFrom={row - 4} lit={6} litAt={one} />
      <div style={{ position: "absolute", left: 60, top: 880, font: `700 40px "${FONT.ui}"`, color: C.text, opacity: ramp(frame, one, 6) }}>
        one jump target per case, <span style={{ color: C.muted }}>plus default → 86</span>
      </div>
      <Sfx at={table - 4} name="pop" volume={0.6} />
      {TARGETS.map((_, k) => <Sfx key={k} at={row - 4 + k * 2} name="tick" volume={0.35} />)}
    </>
  );
};

export const Mailboxes: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const mail = at(line, "mailboxes"), search = at(line, "search"), straight = at(line, "straight"), box7 = at(line, "7", 2), however = at(line, "however");
  // the letter flies straight from the counter to box 7 (index 6) while "go straight to box" is said
  const fly = interpolate(frame, [straight - 2, box7], [0, 1], ease);
  const bx = (k: number) => 60 + (k % 5) * 192 + 86, by = (k: number) => 360 + Math.floor(k / 5) * 230 + 100;
  const lx = interpolate(fly, [0, 1], [540, bx(6)]), ly = interpolate(fly, [0, 1], [1010, by(6)]);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE NUMBERED MAILBOXES</Pill>
      </div>
      {Array.from({ length: 10 }, (_, k) => {
        const hit = k === 6 && frame >= box7;
        return (
          <div key={k} style={{ position: "absolute", left: 60 + (k % 5) * 192, top: 360 + Math.floor(k / 5) * 230, width: 172, height: 200, borderRadius: 14,
                                background: hit ? `${C.yellow}33` : "#1b2230", border: `5px solid ${hit ? C.yellow : "#3a465a"}`,
                                transform: `scale(${pop(frame, mail - 6 + k)})` }}>
            <div style={{ position: "absolute", left: 22, right: 22, top: 40, height: 14, borderRadius: 7, background: "#0a0d12" }} />
            <div style={{ position: "absolute", left: 0, right: 0, bottom: 20, textAlign: "center", font: `800 62px "${FONT.mono}"`,
                          color: hit ? C.yellow : C.text }}>{k + 1}</div>
          </div>
        );
      })}
      {/* the letter for 7 */}
      <div style={{ position: "absolute", left: lx - 70, top: ly - 46, width: 140, height: 92, borderRadius: 10, background: "#f3ead6",
                    boxShadow: "0 14px 30px rgba(0,0,0,.5)", opacity: frame >= box7 + 4 ? 0 : ramp(frame, search - 6, 6),
                    display: "flex", alignItems: "center", justifyContent: "center", font: `800 50px "${FONT.mono}"`, color: "#3b2f20" }}>7</div>
      {frame >= search && frame < straight && (
        <div style={{ position: "absolute", left: 60, top: 860, transform: `scale(${pop(frame, search)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={40}>no searching</Pill>
        </div>
      )}
      {frame >= however - 2 && (
        <div style={{ position: "absolute", left: 60, top: 1110, transform: `scale(${pop(frame, however - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.green} size={44}>one step, however many cases</Pill>
        </div>
      )}
      <Sfx at={mail - 6} name="whoosh" volume={0.6} />
      <Sfx at={straight - 2} name="whoosh" volume={0.5} />
      <Sfx at={box7} name="ding" volume={0.7} />
    </>
  );
};

export const Million: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const add = at(line, "add"), table = at(line, "table"), million = at(line, "million"), eleven = at(line, "eleven");
  // the table from 1 to 1000000: ten real slots, then 999,989 empty ones, then the last
  const stretch = interpolate(frame, [table, million + 6], [0, 1], ease);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={LOOKUP} size={34}>ADD ONE CASE</Pill>
      </div>
      <div style={{ position: "absolute", left: 60, top: 300, ...slide(frame, add - 6, 200, 8) }}>
        <Chip v="case 1000000" color={LOOKUP} w={520} size={44} />
      </div>
      <div style={{ position: "absolute", left: 60, top: 470, font: `700 36px "${FONT.ui}"`, color: C.muted, opacity: ramp(frame, table - 4, 6) }}>
        a table from 1 to 1000000:
      </div>
      <div style={{ position: "absolute", left: 60, top: 540, width: 900, height: 120, opacity: ramp(frame, table - 4, 6) }}>
        {Array.from({ length: 10 }, (_, k) => (
          <div key={k} style={{ position: "absolute", left: k * 30, top: 0, width: 24, height: 120, borderRadius: 6, background: TABLE }} />
        ))}
        <div style={{ position: "absolute", left: 300, top: 0, width: 540 * stretch, height: 120, borderRadius: 6,
                      background: `repeating-linear-gradient(90deg, ${C.border} 0 6px, transparent 6px 10px)` }} />
        <div style={{ position: "absolute", left: 300 + 540 * stretch + 6, top: 0, width: 24, height: 120, borderRadius: 6, background: LOOKUP }} />
      </div>
      <div style={{ position: "absolute", left: 360, top: 680, font: `800 38px "${FONT.mono}"`, color: C.muted, opacity: ramp(frame, million - 6, 6) }}>
        999,989 empty slots
      </div>
      {frame >= million && (
        <div style={{ position: "absolute", left: 60, top: 800, transform: `scale(${pop(frame, million)})`, transformOrigin: "0 50%" }}>
          <Big size={92}>1,000,000 slots</Big>
        </div>
      )}
      {frame >= eleven - 2 && (
        <div style={{ position: "absolute", left: 60, top: 940, transform: `scale(${pop(frame, eleven - 2)})`, transformOrigin: "0 50%" }}>
          <Big size={92} color={C.red}>for 11 cases</Big>
        </div>
      )}
      <Sfx at={add - 6} name="pop" />
      <Sfx at={table} name="whoosh" volume={0.6} />
      <Sfx at={eleven - 2} name="buzz" volume={0.6} />
    </>
  );
};

const KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "10", "1000000"];
export const Lookup: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const lookup = at(line, "lookupswitch"), order = at(line, "order"), searched = at(line, "searched"), dictionary = at(line, "dictionary"),
    eleven = at(line, "eleven"), four = at(line, "four");
  // binary search for 7 in the 11 sorted keys, one look per spoken beat: middle 6 (go right), then 9
  // (go left), then 7 (found)
  const probes: [number, number, number][] = [[5, 6, 10], [8, 6, 7], [6, 6, 6]]; // [probed index, lo, hi after it]
  const looks = [searched, dictionary, eleven];
  const step = looks.filter((f) => frame >= f).length;
  const range = step === 0 ? [0, 10] : [probes[step - 1][1], probes[step - 1][2]];
  const probe = step === 0 ? -1 : probes[step - 1][0];
  const xOf = (k: number) => 60 + k * 72 + (k === 10 ? 4 : 0);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={LOOKUP} size={34}>LIKE A DICTIONARY</Pill>
      </div>
      <Window title="javap -c Days" x={40} y={290} w={1000} size={44} style={{ ...slide(frame, lookup - 6, 0, 8) }}>
        <div style={{ color: LOOKUP }}>1: lookupswitch {"{"} <span style={{ color: C.muted }}>// 11</span></div>
      </Window>
      <div style={{ position: "absolute", left: 60, top: 520, font: `700 36px "${FONT.ui}"`, color: C.muted, opacity: ramp(frame, searched - 6, 6) }}>
        looking for <span style={{ color: C.yellow, fontFamily: FONT.mono }}>7</span>: open the middle, go left or right
      </div>
      {KEYS.map((v, k) => {
        const out = step > 0 && (k < range[0] || k > range[1]) && k !== probe;
        const isProbe = k === probe;
        return (
          <div key={v} style={{ position: "absolute", left: xOf(k), top: 640, transform: `scale(${pop(frame, order - 6 + k)})` }}>
            <Chip v={v} color={isProbe ? (k === 6 ? C.green : C.yellow) : LOOKUP} w={k === 10 ? 170 : 64} h={130} size={k === 10 ? 30 : 38} dim={out} />
          </div>
        );
      })}
      {probe >= 0 && (
        <div style={{ position: "absolute", left: xOf(probe) + 32 - 22, top: 790, font: `800 52px "${FONT.ui}"`, color: probe === 6 ? C.green : C.yellow }}>▲</div>
      )}
      <div style={{ position: "absolute", left: 60, top: 880, font: `800 70px "${FONT.mono}"`, color: C.text, opacity: step > 0 ? 1 : 0 }}>
        looks: <span style={{ color: step === 3 ? C.green : C.yellow }}>{step}</span>{step === 3 ? " ✓ found" : ""}
      </div>
      {frame >= four - 2 && (
        <div style={{ position: "absolute", left: 60, top: 1050, transform: `scale(${pop(frame, four - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={LOOKUP} size={48}>11 cases: at most 4 looks</Pill>
        </div>
      )}
      <Sfx at={lookup - 6} name="whoosh" volume={0.6} />
      {looks.map((f, n) => <Sfx key={n} at={f} name={n === 2 ? "ding" : "tick"} volume={0.6} />)}
      <Sfx at={four - 2} name="pop" />
    </>
  );
};

export const Gap: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const gaps = at(line, "gaps"), still = at(line, "still"), slot = at(line, "slot"), def = at(line, "default");
  const rows: [string, string, boolean][] = [["1", "36", false], ["2", "39", false], ["3", "42", false], ["4", "48", true], ["5", "45", false], ["default", "48", false]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, display: "flex", gap: 14, alignItems: "center" }}>
        {["1", "2", "3", "", "5"].map((v, k) => (
          <div key={k} style={{ transform: `scale(${pop(frame, gaps - 4 + k * 2)})` }}>
            {v ? <Chip v={v} color={TABLE} w={120} /> : <div style={{ width: 120, height: 84, borderRadius: 18, border: `4px dashed ${C.muted}` }} />}
          </div>
        ))}
        <span style={{ font: `700 36px "${FONT.ui}"`, color: C.muted, marginLeft: 10, opacity: ramp(frame, gaps + 8, 6) }}>a gap at 4</span>
      </div>
      <Window title="javap -c Days" x={40} y={330} w={1000} size={40} style={{ ...slide(frame, still - 8, 0, 8) }}>
        <div style={{ color: TABLE }}>1: tableswitch {"{"} <span style={{ color: C.muted }}>// 1 to 5</span></div>
        {rows.map(([k, t, hole]) => (
          <div key={k} style={{ margin: "0 -22px", padding: "0 22px", color: hole && frame >= slot ? C.yellow : C.text,
                                background: (hole && frame >= slot) || (k === "default" && frame >= def) ? `${C.yellow}26` : "transparent" }}>
            {k.padStart(10)}: {t}{hole && frame >= def ? "   ← the default's target" : ""}
          </div>
        ))}
        <div>{"}"}</div>
      </Window>
      <Stamp text="STILL A TABLE" color={TABLE} at={still + 4} x={620} y={1120} rotate={-6} />
      <Sfx at={gaps - 4} name="pop" volume={0.6} />
      <Sfx at={still + 4} name="hit" volume={0.6} />
      <Sfx at={slot} name="tick" />
      <Sfx at={def} name="ding" volume={0.6} />
    </>
  );
};

/** Two cost bars: javac's cost of a table and of a lookup for one switch; the cheaper one gets the tick. */
const Costs: React.FC<{ y: number; title: string; table: number; lookup: number; when: number; tick: number }> = ({ y, title, table, lookup, when, tick }) => {
  const frame = useCurrentFrame();
  const max = Math.max(table, lookup);
  const w = (v: number) => 40 + 420 * Math.min(1, v / max) * ramp(frame, when + 4, 12);
  const row = (name: string, v: number, color: string, win: boolean) => (
    <div style={{ display: "flex", alignItems: "center", gap: 20, marginTop: 18 }}>
      <span style={{ width: 150, font: `800 36px "${FONT.mono}"`, color }}>{name}</span>
      <div style={{ width: w(v), height: 44, borderRadius: 10, background: color, opacity: 0.85 }} />
      <span style={{ font: `800 34px "${FONT.mono}"`, color: C.text }}>{v.toLocaleString("en-US")}</span>
      {win && frame >= tick && <span style={{ font: `800 44px "${FONT.ui}"`, color: C.green, transform: `scale(${pop(frame, tick)})` }}>✓</span>}
    </div>
  );
  return (
    <Card x={60} y={y} w={960} h={300} color={frame >= tick ? C.green : C.border} style={{ padding: "26px 34px", ...slide(frame, when, -200, 8) }}>
      <div style={{ font: `800 40px "${FONT.mono}"`, color: C.text }}>{title}</div>
      {row("table", table, TABLE, table <= lookup)}
      {row("lookup", lookup, LOOKUP, lookup < table)}
    </Card>
  );
};

export const Rule: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const weighs = at(line, "weighs"), search = at(line, "search"), picks = at(line, "picks");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>JAVAC'S RULE</Pill>
        <div style={{ font: `700 34px "${FONT.ui}"`, color: C.muted, marginTop: 20, opacity: ramp(frame, weighs, 6) }}>
          cost = size + 3 × time · the smaller one wins
        </div>
      </div>
      {/* javac's numbers for cases 1..10: table 4 + 10 + 3·3 = 23, lookup 3 + 2·10 + 3·10 = 53; with 1000000: 1,000,013 and 58 */}
      <Costs y={380} title="cases 1 to 10" table={23} lookup={53} when={weighs - 6} tick={picks} />
      <Costs y={720} title="… + case 1000000" table={1000013} lookup={58} when={search - 6} tick={picks + 6} />
      <Sfx at={weighs - 6} name="whoosh" volume={0.6} />
      <Sfx at={search - 6} name="whoosh" volume={0.6} />
      <Sfx at={picks} name="ding" volume={0.6} />
      <Sfx at={picks + 6} name="ding" volume={0.6} />
    </>
  );
};

export const Cost: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const matter = at(line, "matter"), few = at(line, "few"), speed = at(line, "speed"), interview = at(line, "interview");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={110} style={{ ...slide(frame, matter - 8, 0, 8) }}>Does it matter?</Big>
      </div>
      <div style={{ position: "absolute", left: 60, top: 400, display: "flex", gap: 40 }}>
        {([["tableswitch", "1 jump", TABLE], ["lookupswitch", "≤ 4 looks", LOOKUP]] as const).map(([name, cost, color], n) => (
          <Card key={name} x={0} y={0} w={460} h={260} color={color} style={{ position: "relative", padding: "30px 30px", transform: `scale(${pop(frame, few - 4 + n * 4)})` }}>
            <div style={{ font: `800 40px "${FONT.mono}"`, color }}>{name}</div>
            <div style={{ font: `800 76px "${FONT.display}"`, color: C.text, marginTop: 30 }}>{cost}</div>
          </Card>
        ))}
      </div>
      {frame >= speed - 2 && (
        <div style={{ position: "absolute", left: 60, top: 740, transform: `scale(${pop(frame, speed - 2)})`, transformOrigin: "0 50%" }}>
          <Pill color={C.red} size={44}>not a speed trick</Pill>
        </div>
      )}
      <Stamp text="AN INTERVIEW ANSWER" color={C.green} at={interview} x={540} y={1020} rotate={-5} />
      <Sfx at={few - 4} name="pop" volume={0.6} />
      <Sfx at={few} name="pop" volume={0.6} />
      <Sfx at={speed - 2} name="buzz" volume={0.5} />
      <Sfx at={interview} name="hit" volume={0.6} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const close = at(line, "close-together"), slot = at(line, "slot"), spread = at(line, "spread-out"), searched = at(line, "searched");
  const rows: [string, string, string, string, number, number][] = [
    ["①", "Close together → tableswitch", "jump straight to the case's slot: one step", TABLE, close, slot],
    ["②", "Spread out → lookupswitch", "the cases sorted and searched: a few looks", LOOKUP, spread, searched]];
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
            <span style={{ font: `800 56px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>{title}</span>
          </div>
          <div style={{ font: `700 42px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 22 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={close - 6} name="whoosh" volume={0.6} />
      <Sfx at={slot} name="pop" />
      <Sfx at={spread - 6} name="whoosh" volume={0.6} />
      <Sfx at={searched} name="ding" volume={0.6} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const two = at(line, "two"), hash = at(line, "hash"), apart = at(line, "apart");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <div style={{ display: "flex", gap: 14 }}>
          {["3.1", "3.2", "3.3"].map((p, n) => (
            <span key={p} style={{ transform: `scale(${pop(frame, n * 3)})` }}><Pill color={C.green} size={28}>{p} ✓</Pill></span>
          ))}
        </div>
        <Big size={110} style={{ marginTop: 36, background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 3.4</Big>
        <Big size={70} style={{ marginTop: 20 }}>Two different Strings, <span style={{ color: C.yellow }}>one hash code</span></Big>
      </div>
      {([["\"Aa\".hashCode()", two - 2], ["\"BB\".hashCode()", two + 6]] as const).map(([code, when], n) => (
        <Card key={code} x={60} y={640 + n * 160} w={960} h={130} color={frame >= hash ? C.yellow : C.border}
              style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 36px", ...slide(frame, when, n ? 200 : -200, 8) }}>
          <span style={{ font: `800 54px "${FONT.mono}"`, color: C.text }}>{code}</span>
          <span style={{ font: `800 64px "${FONT.mono}"`, color: C.yellow, opacity: ramp(frame, hash, 6) }}>2112</span>
        </Card>
      ))}
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 3.4
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={hash} name="ding" volume={0.6} />
      <Sfx at={apart} name="tick" volume={0.5} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const cases = at(line, "cases"), table = at(line, "tableswitch"), lookup = at(line, "lookupswitch"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "tableswitch", TABLE, table], ["B", "lookupswitch", LOOKUP, lookup]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <div style={{ marginTop: 40, display: "flex", gap: 20, alignItems: "center" }}>
          <span style={{ font: `800 50px "${FONT.mono}"`, color: C.pink, opacity: ramp(frame, cases - 4, 6) }}>case</span>
          {["1", "3", "5", "7"].map((v, k) => (
            <div key={v} style={{ transform: `scale(${pop(frame, cases + k * 4)})` }}><Chip v={v} color={C.purple} w={120} /></div>
          ))}
        </div>
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={480 + n * 190} w={960} h={160} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 36px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 96, height: 96, borderRadius: 48, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 56px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 70px "${FONT.mono}"`, color: C.text }}>{name}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 900, transform: `scale(${pop(frame, comment - 2)})`,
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
