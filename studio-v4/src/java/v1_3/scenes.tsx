// The ten scenes of Java Under the Hood 1.3, "Can you replace java.lang.String with your own?"
// (content/java/1.3-replace-string/script.yaml). Each scene runs from its line's start until the next
// line starts and times its beats to its line's words. Every terminal line is what JDK 17.0.18
// printed for the samples (javac, java Main, java Loaders, java Define).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Big, Card, Pill, Sfx, Term, Window, paintJava, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const ease = { ...clamp, easing: (x: number) => 1 - (1 - x) ** 3 };

const FAKE = ["package java.lang;", "", "public final class String {", "    public int length() {", "        return 42;", "    }", "}"];

/** Source lines typed out from frame `from`, `speed` characters a frame, in editor colours. */
function typed(lines: string[], frame: number, from: number, speed = 3): React.ReactNode[] {
  let left = Math.max(0, (frame - from) * speed);
  return lines.map((l, n) => {
    const part = l.slice(0, Math.max(0, Math.min(l.length, left)));
    left -= l.length + 1;
    return <div key={n}>{part ? paintJava(part) : " "}</div>;
  });
}

/** A pill counting the attempts, red once the attempt has failed. */
const Attempt: React.FC<{ n: number; failed: boolean }> = ({ n, failed }) => (
  <div style={{ position: "absolute", left: 60, top: 182 }}>
    <Pill color={failed ? C.red : C.amber} size={32}>TRY {n}{failed ? " ✗" : ""}</Pill>
  </div>
);

export const Hook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const tried = at(line, "tried");
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
        <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
        <Big size={104} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`,
                                 transformOrigin: "0 50%" }}>
          Can you replace Java's <span style={{ color: C.yellow }}>String</span> class with your own?
        </Big>
      </div>
      <Window title="java/lang/String.java  (mine)" x={60} y={680} w={960} size={34} style={{ ...slide(frame, -4, 0, 8) }}>
        {typed(FAKE, frame, 0)}
      </Window>
      <Stamp text="I TRIED." color={C.yellow} at={tried - 2} x={700} y={1000} rotate={-7} />
      {[0, 12, 24].map((f) => <Sfx key={f} at={f} name="tick" volume={0.5} />)}
      <Sfx at={tried - 2} name="hit" volume={0.7} />
    </>
  );
};

export const Javac: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const forty = at(line, "42"), javac = at(line, "javac"), refuses = at(line, "refuses"), pkg = at(line, "package");
  return (
    <>
      <Attempt n={1} failed={frame >= refuses} />
      <Window title="java/lang/String.java" x={40} y={260} w={1000} size={30} style={{ ...slide(frame, -6, 0, 8) }}>
        {FAKE.map((l, n) => (
          <div key={n} style={{ background: n === 4 && frame >= forty - 2 ? `${C.purple}33` : "transparent" }}>{paintJava(l) || " "}</div>
        ))}
      </Window>
      {frame >= forty - 2 && (
        <div style={{ position: "absolute", left: 560, top: 495, transform: `scale(${pop(frame, forty - 2)})` }}>
          <Pill color={C.purple} size={32}>every length = 42</Pill>
        </div>
      )}
      <Term title="terminal" x={40} y={690} w={1000} size={30} style={{ ...slide(frame, javac - 8, 0, 8) }} lines={[
        { t: "$ javac java/lang/String.java", at: javac - 4, typed: true },
        { t: "java/lang/String.java:1: error:", at: refuses - 2, color: C.red },
        { t: "package exists in another module:", at: pkg - 2, color: C.red },
        { t: "java.base", at: pkg + 8, color: C.red },
        { t: "1 error", at: pkg + 14, color: C.muted },
      ]} />
      <Stamp text="REFUSED" color={C.red} at={pkg + 16} x={720} y={1150} rotate={-7} />
      <Sfx at={forty - 2} name="pop" />
      <Sfx at={javac - 4} name="tick" />
      <Sfx at={refuses - 2} name="buzz" />
      <Sfx at={pkg + 16} name="hit" volume={0.6} />
    </>
  );
};

/** A folder or file on the class path: a row with its order number. */
const PathRow: React.FC<{ n: number; name: string; note: string; color: string; y: number; style?: React.CSSProperties }> =
  ({ n, name, note, color, y, style }) => (
    <Card x={60} y={y} w={960} h={110} color={color} style={{ display: "flex", alignItems: "center", gap: 26, padding: "0 30px", ...style }}>
      <span style={{ width: 66, height: 66, borderRadius: 33, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                     font: `800 40px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{n}</span>
      <span style={{ font: `700 36px "${FONT.mono}"`, color: C.text }}>{name}</span>
      <span style={{ font: `700 28px "${FONT.ui}"`, color, marginLeft: "auto" }}>{note}</span>
    </Card>
  );

export const Classpath: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const old = at(line, "old"), first = at(line, "first"), printed = at(line, "printed"), five = at(line, "5");
  const swap = interpolate(frame, [first, first + 10], [0, 1], ease);
  return (
    <>
      <Attempt n={2} failed={frame >= five} />
      <Term title="terminal" x={40} y={260} w={1000} size={30} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ javac --release 8 java/lang/String.java", at: old - 6, typed: true },
        { t: "$ java -cp fake:. Main", at: first + 4, typed: true },
        { t: "\"hello\".length() = 5", at: printed, color: C.green },
      ]} />
      <div style={{ position: "absolute", left: 60, top: 540, font: `700 28px "${FONT.mono}"`, color: C.muted, opacity: ramp(frame, first - 8, 8) }}>
        class path, searched in order
      </div>
      <PathRow n={swap > 0.5 ? 1 : 2} name="fake/java/lang/String.class" note="mine" color={C.red} y={590 + 140 * (1 - swap)}
               style={{ opacity: ramp(frame, first - 8, 8) }} />
      <PathRow n={swap > 0.5 ? 2 : 1} name="./Main.class" note="" color={C.border} y={590 + 140 * swap}
               style={{ opacity: ramp(frame, first - 8, 8) }} />
      {frame >= five - 3 && (
        <div style={{ position: "absolute", left: 60, right: 140, top: 900, display: "flex", alignItems: "center", gap: 50,
                      transform: `scale(${pop(frame, five - 3)})`, transformOrigin: "0 50%" }}>
          <Big size={230} color={C.green} style={{ textShadow: `0 0 50px ${C.green}66` }}>5</Big>
          <div>
            <div style={{ font: `800 60px "${FONT.display}"`, color: C.text }}>the real String</div>
            <div style={{ font: `800 60px "${FONT.display}"`, color: C.red, textDecoration: `line-through ${C.red} 6px` }}>not my 42</div>
          </div>
        </div>
      )}
      <Sfx at={old - 6} name="tick" />
      <Sfx at={first} name="whoosh" volume={0.6} />
      <Sfx at={first + 4} name="tick" />
      <Sfx at={five - 3} name="buzz" />
    </>
  );
};

/** A person, drawn in one colour. */
const Person: React.FC<{ color: string; size?: number }> = ({ color, size = 110 }) => (
  <svg width={size} height={size} viewBox="0 0 100 100" style={{ flex: "none" }}>
    <circle cx={50} cy={30} r={20} fill={color} />
    <path d="M 14 96 Q 14 58 50 58 Q 86 58 86 96 Z" fill={color} />
  </svg>
);

/** A small document icon with a label under it. */
const MiniFile: React.FC<{ color: string; label: string; scale?: number }> = ({ color, label, scale = 1 }) => (
  <div style={{ marginLeft: "auto", textAlign: "center", transform: `scale(${scale})`, flex: "none" }}>
    <svg width={74} height={92} viewBox="0 0 74 92">
      <path d="M6 3 H50 L71 24 V86 Q71 89 68 89 H6 Q3 89 3 86 V6 Q3 3 6 3 Z" fill={C.raised} stroke={color} strokeWidth={4} />
      <path d="M50 3 V20 Q50 24 54 24 H71" fill="none" stroke={color} strokeWidth={4} />
      {[0, 1, 2].map((n) => <rect key={n} x={14} y={40 + n * 14} width={n === 1 ? 32 : 44} height={6} rx={3} fill={color} opacity={0.5} />)}
    </svg>
    <div style={{ font: `700 22px "${FONT.mono}"`, color, marginTop: 4, whiteSpace: "nowrap" }}>{label}</div>
  </div>
);

// three desks, top to bottom: the most senior first
const DESK_Y = [300, 560, 820], DESK_H = 210;
const TRACK_X = 730;
/** A desk: a person, a title and a note, lit when `lit` is past 0. */
const Desk: React.FC<{ row: number; title: string; note: string; color: string; lit: number; enter: number; children?: React.ReactNode }> =
  ({ row, title, note, color, lit, enter, children }) => {
    const frame = useCurrentFrame();
    return (
      <Card x={60} y={DESK_Y[row]} w={640} h={DESK_H} color={lit > 0 ? color : C.border}
            style={{ display: "flex", alignItems: "center", gap: 24, padding: "0 30px", ...slide(frame, enter, -200, 10),
                     boxShadow: `0 26px 60px rgba(0,0,0,.55), 0 0 ${50 * lit}px ${color}88` }}>
        <Person color={color} />
        <div>
          <div style={{ font: `800 46px "${FONT.display}"`, color: C.text, whiteSpace: "nowrap" }}>{title}</div>
          <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted, marginTop: 6, whiteSpace: "nowrap" }}>{note}</div>
        </div>
        {children}
      </Card>
    );
  };

/** The request, climbing the track beside the desks: below the bottom desk, then row by row upwards. */
function climb(frame: number, stops: number[]): number {
  // stops[k]: the frame the request reaches desk row 2 - k (bottom first); it starts below the screen's middle
  let y = DESK_Y[2] + DESK_H + 160;
  const targets = [DESK_Y[2], DESK_Y[1], DESK_Y[0]].map((d) => d + DESK_H / 2 - 40);
  stops.forEach((s, k) => {
    const from = k === 0 ? y : targets[k - 1];
    if (frame >= s - 12) y = interpolate(frame, [s - 12, s], [from, targets[k]], ease);
  });
  return y;
}

const Request: React.FC<{ y: number; text: string; color: string; opacity?: number }> = ({ y, text, color, opacity = 1 }) => (
  <div style={{ position: "absolute", left: TRACK_X, top: y, width: 290, height: 80, boxSizing: "border-box", borderRadius: 18, opacity,
                background: C.raised, border: `3px solid ${color}`, display: "flex", alignItems: "center", justifyContent: "center",
                font: `800 26px "${FONT.mono}"`, color: C.text, boxShadow: "0 14px 30px rgba(0,0,0,.5)" }}>{text}</div>
);

const Track: React.FC = () => (
  <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
    <line x1={TRACK_X + 145} y1={DESK_Y[0] + 40} x2={TRACK_X + 145} y2={DESK_Y[2] + DESK_H + 120} stroke={C.border} strokeWidth={6}
          strokeDasharray="4 16" strokeLinecap="round" />
  </svg>
);

export const Office: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const request = at(line, "request"), senior = at(line, "senior"), first = at(line, "first");
  const stops = [request + 6, senior, first];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.purple} size={34}>LIKE AN OFFICE</Pill>
      </div>
      <Track />
      <Desk row={0} title="Head clerk" note="has the originals" color={C.gold} lit={frame >= first ? 1 : 0} enter={-14} />
      <Desk row={1} title="Senior clerk" note="asks upstairs first" color={C.blue} lit={frame >= stops[1] && frame < first ? 0.6 : 0} enter={-10} />
      <Desk row={2} title="Junior clerk" note="takes your request" color={C.green} lit={frame >= stops[0] && frame < stops[1] ? 0.6 : 0} enter={-6} />
      {frame >= request - 8 && <Request y={climb(frame, stops)} text="a request" color={frame >= first ? C.gold : C.purple} />}
      {stops.map((s) => <Sfx key={s} at={s} name="pop" volume={0.7} />)}
      <Sfx at={first} name="ding" volume={0.6} />
    </>
  );
};

export const Chain: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const passes = at(line, "passes"), up = at(line, "up"), boot = at(line, "bootstrap"), real = at(line, "real"),
    file = at(line, "file"), never = at(line, "never");
  const stops = [4, passes + 12, up + 8];
  const found = frame >= boot;
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.blue} size={34}>THE CLASS LOADERS</Pill>
      </div>
      <Track />
      <Desk row={0} title="Bootstrap" note="java.base: java.lang.*" color={C.gold} lit={found ? 0.5 + 0.5 * Math.sin(frame / 4) : frame >= stops[2] ? 0.6 : 0} enter={-14}>
        {frame >= real - 4 && <MiniFile color={C.green} label="real ✓" scale={pop(frame, real - 4)} />}
      </Desk>
      <Desk row={1} title="Platform" note="java.sql, …" color={C.blue} lit={frame >= stops[1] && frame < stops[2] ? 0.6 : 0} enter={-10} />
      <Desk row={2} title="App loader" note="your class path" color={C.green} lit={frame < stops[1] ? 0.6 : 0} enter={-6}>
        <MiniFile color={C.red} label="mine" />
      </Desk>
      {frame < real && <Request y={climb(frame, stops)} text="java.lang.String?" color={found ? C.green : C.purple}
                                opacity={1 - ramp(frame, real - 6, 6)} />}
      <Stamp text="NEVER OPENED" color={C.red} at={never - 2} x={540} y={1130} rotate={-6} />
      {frame >= file - 2 && frame < never - 2 && (
        <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
          <circle cx={636} cy={DESK_Y[2] + DESK_H / 2} r={78} fill="none" stroke={C.red} strokeWidth={6}
                  strokeDasharray={`${490 * ramp(frame, file - 2, 10)} 490`} />
        </svg>
      )}
      {stops.map((s) => <Sfx key={s} at={s} name="pop" volume={0.6} />)}
      <Sfx at={boot} name="ding" volume={0.6} />
      <Sfx at={real - 4} name="pop" />
      <Sfx at={never - 2} name="hit" volume={0.6} />
    </>
  );
};

export const Proof: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const strings = at(line, "string's"), nul = at(line, "null"), means = at(line, "null", 2), jvm = at(line, "jvm");
  const glow = frame >= nul ? 0.5 + 0.5 * Math.sin((frame - nul) / 4) : 0;
  return (
    <>
      <Term title="java Loaders" x={40} y={190} w={1000} size={27} style={{ ...slide(frame, -6, 0, 8) }} lines={[
        { t: "$ java Loaders", at: 0, typed: true },
        { t: "String  -> null", at: strings, color: frame >= nul ? C.yellow : C.text },
        { t: "Loaders -> …$AppClassLoader@73d16e93", at: strings + 8 },
        { t: "  parent of app: …$PlatformClassLoader@30f39991", at: strings + 14, color: C.muted },
        { t: "  parent of platform: null", at: strings + 20, color: frame >= nul ? C.yellow : C.muted },
      ]} />
      {frame >= means - 4 && (
        <div style={{ position: "absolute", left: 60, top: 610, display: "flex", alignItems: "center", gap: 36,
                      transform: `scale(${pop(frame, means - 4)})`, transformOrigin: "0 50%" }}>
          <span style={{ font: `800 140px "${FONT.mono}"`, color: C.yellow, textShadow: `0 0 ${50 * glow}px ${C.yellow}` }}>null</span>
          <span style={{ font: `800 80px "${FONT.display}"`, color: C.text }}>=</span>
          <Pill color={C.gold} size={52}>bootstrap</Pill>
        </div>
      )}
      {frame >= jvm - 12 && (
        <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, jvm - 12, 0, 8) }}>
          <Card x={240} y={830} w={600} h={300} color={C.purple}
                style={{ textAlign: "center", padding: "26px 0", boxShadow: `0 26px 60px rgba(0,0,0,.55), 0 0 ${30 + 20 * Math.sin(frame / 4)}px ${C.purple}88` }}>
            <div style={{ font: `800 80px "${FONT.display}"`, color: C.text, letterSpacing: -1 }}>JVM</div>
            <div style={{ marginTop: 18 }}><Pill color={C.gold} size={40}>bootstrap loader</Pill></div>
            <div style={{ font: `700 28px "${FONT.ui}"`, color: C.muted, marginTop: 24 }}>built in, written in native code</div>
          </Card>
        </div>
      )}
      <Sfx at={strings} name="tick" />
      <Sfx at={nul} name="pop" />
      <Sfx at={means - 4} name="hit" volume={0.6} />
      <Sfx at={jvm - 12} name="whoosh" volume={0.6} />
    </>
  );
};

const DEFINE = ["class Define extends ClassLoader {", "  // load Hack.class's bytes, then:", '  defineClass("java.lang.Hack", …);', "}"];

export const Define: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const own = at(line, "own"), security = at(line, "security"), prohibited = at(line, "prohibited"), name = at(line, "name");
  return (
    <>
      <Attempt n={3} failed={frame >= prohibited} />
      <Window title="Define.java" x={40} y={260} w={1000} size={30} style={{ ...slide(frame, -6, 0, 8) }}>
        {DEFINE.map((l, n) => <div key={n} style={{ color: l.trim().startsWith("//") ? C.muted : undefined }}>
          {l.trim().startsWith("//") ? l : paintJava(l)}</div>)}
      </Window>
      <Term title="terminal" x={40} y={590} w={1000} size={30} style={{ ...slide(frame, own - 10, 0, 8) }} lines={[
        { t: "$ java Define Hack.class", at: own - 6, typed: true },
        { t: "Exception in thread \"main\"", at: security - 2, color: C.red },
        { t: "java.lang.SecurityException:", at: security + 2, color: C.red },
        { t: "Prohibited package name: java.lang", at: prohibited - 2, color: C.red },
      ]} />
      <Stamp text="BLOCKED" color={C.red} at={name} x={700} y={1110} rotate={-7} />
      <Sfx at={own - 6} name="tick" />
      <Sfx at={security - 2} name="buzz" />
      <Sfx at={name} name="hit" volume={0.6} />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const no = at(line, "no"), delegation = at(line, "delegation"), real = at(line, "real"), refuses = at(line, "refuses"),
    packages = at(line, "packages");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>THE INTERVIEW ANSWER</Pill>
      </div>
      {frame >= no - 3 && (
        <div style={{ position: "absolute", left: 60, top: 270, transform: `scale(${pop(frame, no - 3)})`, transformOrigin: "0 50%" }}>
          <Big size={190} color={C.red}>No.</Big>
        </div>
      )}
      {([["①", "Delegation", "asks the parents first, so bootstrap loads the real String", C.gold, delegation, real],
         ["②", "java.* packages", "refused from any loader of yours", C.red, refuses, packages]] as const).map(([num, title, text, color, when, lit], n) => (
        <Card key={num} x={60} y={520 + n * 320} w={960} h={280} color={frame >= lit ? color : C.border}
              style={{ padding: "30px 40px", ...slide(frame, when - 6, -200, 8) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 22 }}>
            <span style={{ font: `800 60px "${FONT.display}"`, color }}>{num}</span>
            <span style={{ font: `800 70px "${n ? FONT.mono : FONT.display}"`, color: C.text, letterSpacing: n ? 0 : -2 }}>{title}</span>
          </div>
          <div style={{ font: `700 40px/1.25 "${FONT.ui}"`, color: frame >= lit ? C.text : C.muted, marginTop: 20 }}>{text}</div>
        </Card>
      ))}
      <Sfx at={no - 3} name="hit" />
      <Sfx at={delegation - 6} name="whoosh" volume={0.6} />
      <Sfx at={real} name="pop" volume={0.7} />
      <Sfx at={refuses - 6} name="whoosh" volume={0.6} />
      <Sfx at={packages} name="pop" volume={0.7} />
    </>
  );
};

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const half = at(line, "half");
  const follow = pop(frame, 4);
  const chips: [string, string, string][] = [["int count = 0;", "a local", C.green], ["class Point { int x; }", "a field", C.amber]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 1.4</Big>
        <Big size={78} style={{ marginTop: 26 }}>"Primitives live</Big>
        <Big size={78}>on the stack."</Big>
      </div>
      {chips.map(([code, what, color], n) => (
        <Card key={code} x={60} y={610 + n * 150} w={960} h={120} color={color}
              style={{ display: "flex", alignItems: "center", padding: "0 34px", ...slide(frame, 6 + n * 5, n ? 200 : -200, 10) }}>
          <span style={{ font: `700 40px "${FONT.mono}"` }}>{paintJava(code)}</span>
          <span style={{ font: `800 34px "${FONT.ui}"`, color, marginLeft: "auto" }}>{n && frame >= half ? "heap?" : what}</span>
        </Card>
      ))}
      <Stamp text="HALF WRONG" color={C.red} at={half} x={540} y={980} rotate={-6} />
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 1.4
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={half} name="hit" volume={0.6} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const driver = at(line, "java.sql"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "Bootstrap", C.gold, driver + 4], ["B", "Platform", C.blue, driver + 12]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, right: 140 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <Big size={84} style={{ marginTop: 34 }}>Which loader loads</Big>
        <div style={{ font: `800 76px "${FONT.mono}"`, color: C.yellow, marginTop: 10 }}>java.sql.Driver?</div>
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={560 + n * 230} w={960} h={190} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 40px", transform: `scale(${pop(frame, when)})` }}>
          <span style={{ width: 110, height: 110, borderRadius: 55, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 64px "${FONT.display}"`, color: "#0a0d12", flex: "none" }}>{key}</span>
          <span style={{ font: `800 84px "${FONT.display}"`, color: C.text }}>{name}</span>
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
      <Sfx at={driver + 4} name="pop" />
      <Sfx at={driver + 12} name="pop" />
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
