// The nine scenes of Java Under the Hood 1.1, "Java is NOT platform independent"
// (content/java/1.1-not-independent/script.yaml). Each scene runs from its line's start until the next
// line starts and times its beats to its line's words. What a terminal shows is what JDK 17.0.18
// printed for samples/Hello.java and samples/Loop.java (xxd, javap -c).
import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { C, FONT } from "../../theme";
import { Line, frames, wordAt } from "../../timeline";
import { Arrow, Stamp, clamp, pop, ramp } from "../../ui";
import { BRAND, Card, ClassFile, Jvm, OS, Os, Sfx, slide } from "../ui";

type SceneProps = { line: Line };
const at = (line: Line, word: string, nth = 1, shift = 0) => frames(wordAt(line, word, nth) + shift);
const SYSTEMS: Os[] = ["Windows", "macOS", "Linux"];
const JVM_X = [40, 390, 740];

const Big: React.FC<{ children: React.ReactNode; size?: number; color?: string; style?: React.CSSProperties }> =
  ({ children, size = 120, color = C.text, style }) => (
    <div style={{ font: `800 ${size}px/1.0 "${FONT.display}"`, letterSpacing: -3, color, ...style }}>{children}</div>
  );

const Pill: React.FC<{ children: React.ReactNode; color: string; size?: number; style?: React.CSSProperties }> =
  ({ children, color, size = 30, style }) => (
    <span style={{ font: `800 ${size}px "${FONT.ui}"`, color: "#0a0d12", background: color, borderRadius: 999,
                   padding: `${size * 0.3}px ${size * 0.7}px`, whiteSpace: "nowrap", ...style }}>{children}</span>
  );

/** One class file above three JVMs, joined by arrows: the picture the hook and the next line share.
 * `enter` is the frame the JVMs start sliding in (negative: already moving at frame 0). */
const OneFileThreeJvms: React.FC<{ enter: number; file?: number; jvms?: number }> = ({ enter, file = 0, jvms = 0 }) => {
  const frame = useCurrentFrame();
  return (
    <>
      <div style={{ position: "absolute", left: 425, top: 730, ...slide(frame, enter, 0, 8) }}>
        <ClassFile x={0} y={0} scale={0.78} color={file ? C.green : C.purple} tag={file ? "same file ✓" : "bytecode"} />
      </div>
      {SYSTEMS.map((os, n) => (
        <React.Fragment key={os}>
          <Arrow a={[540, 1050]} b={[JVM_X[n] + 150, 1095]} color={OS[os].color}
                 progress={interpolate(frame, [enter + 6 + n * 3, enter + 16 + n * 3], [0, 1], clamp)} />
          <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, enter + n * 3, n === 1 ? 0 : (n ? 260 : -260), 12) }}>
            <Jvm os={os} x={JVM_X[n]} y={1080} scale={0.82} glow={jvms * (0.6 + 0.4 * Math.sin(frame / 5 + n))} />
          </div>
        </React.Fragment>
      ))}
    </>
  );
};

/** The three JVMs alone, sliding in from the sides from frame `enter`, each glowing in turn. */
const JvmRow: React.FC<{ enter: number; y: number }> = ({ enter, y }) => {
  const frame = useCurrentFrame();
  return (
    <>
      {SYSTEMS.map((os, n) => (
        <div key={os} style={{ position: "absolute", left: 0, top: 0, ...slide(frame, enter + n * 3, n === 1 ? 0 : (n ? 300 : -300), 12) }}>
          <Jvm os={os} x={JVM_X[n]} y={y} scale={0.9} glow={0.35 + 0.35 * Math.sin(frame / 4 - n * 1.3)} />
        </div>
      ))}
    </>
  );
};

export const Hook: React.FC<SceneProps & { variant: string }> = ({ line, variant }) => {
  const frame = useCurrentFrame();
  if (variant === "b") {
    const most = at(line, "most");
    // the answers start arriving while the question is still being asked, so the middle never sits empty
    const answers: [string, number][] = [["Yes ✓", 12], ["Of course", 22], ["Yes, it's Java!", 32], ["Yes", most], ["Obviously", most + 6]];
    return (
      <>
        <Sfx at={0} name="hit" />
        <div style={{ position: "absolute", left: 60, top: 190, right: 60 }}>
          <Pill color={C.amber} size={34}>INTERVIEW QUESTION</Pill>
          <Big size={118} style={{ marginTop: 36, transform: `scale(${interpolate(frame, [0, 10], [1.06, 1], clamp)})`,
                                   transformOrigin: "0 50%" }}>
            Is the <span style={{ color: C.yellow }}>JVM</span> platform independent?
          </Big>
        </div>
        {answers.map(([t, when], n) => {
          const p = pop(frame, when);
          return (
            <React.Fragment key={t}>
              {p > 0.01 && (
                <div style={{ position: "absolute", left: [70, 420, 640, 160, 560][n], top: [700, 760, 680, 860, 880][n], transform: `scale(${p})`,
                              font: `800 42px "${FONT.ui}"`, color: C.text, background: C.raised, border: `3px solid ${C.green}`,
                              borderRadius: "28px 28px 28px 6px", padding: "16px 26px", whiteSpace: "nowrap",
                              boxShadow: "0 16px 36px rgba(0,0,0,.5)" }}>{t}</div>
              )}
              <Sfx at={when} name="pop" volume={0.7} />
            </React.Fragment>
          );
        })}
        <JvmRow enter={-4} y={1080} />
      </>
    );
  }
  const not = interpolate(frame, [0, 9], [1.4, 1], { ...clamp, easing: (x) => 1 - (1 - x) ** 3 });
  return (
    <>
      <Sfx at={0} name="hit" />
      <div style={{ position: "absolute", left: 60, top: 180 }}>
        <Big size={140}>Java is</Big>
        <Big size={260} color={C.red} style={{ transform: `scale(${not}) rotate(${(not - 1) * -10}deg)`, transformOrigin: "0 60%",
                                               textShadow: `0 0 ${50 * (not - 0.6)}px ${C.red}`, margin: "6px 0" }}>NOT</Big>
        <Big size={130}>platform</Big>
        <Big size={130}>independent.</Big>
      </div>
      <JvmRow enter={-4} y={1080} />
    </>
  );
};

export const Split: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const code = at(line, "code"), jvm = at(line, "jvm"), trick = at(line, "trick");
  const rows: [string, string, string, number][] = [
    ["Your code", "same everywhere", C.green, code], ["The JVM", "one per system", C.amber, jvm]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 200, right: 60 }}>
        {rows.map(([name, tag, color, when]) => (
          <div key={name} style={{ display: "flex", alignItems: "center", gap: 28, marginBottom: 36, ...slide(frame, when, -120) }}>
            <Big size={96}>{name}</Big>
            <Pill color={color} size={36}>{tag}</Pill>
          </div>
        ))}
        <div style={{ opacity: ramp(frame, trick - 4, 8), marginTop: 20 }}>
          <Big size={84} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>That's the whole trick.</Big>
        </div>
      </div>
      <Sfx at={code} name="pop" />
      <Sfx at={jvm} name="pop" />
      <Sfx at={trick} name="ding" volume={0.7} />
      <OneFileThreeJvms enter={-30} file={frame >= code ? 1 : 0} jvms={frame >= jvm ? 1 : 0} />
    </>
  );
};

const Book: React.FC<{ x: number; y: number; edition: string; color: string; bytes: string; show: number }> =
  ({ x, y, edition, color, bytes, show }) => (
    <div style={{ position: "absolute", left: x, top: y, width: 400, height: 500, transform: `scale(${0.6 + 0.4 * show})`,
                  opacity: Math.min(1, show * 1.5), transformOrigin: "50% 60%" }}>
      <div style={{ position: "absolute", inset: 0, borderRadius: "10px 26px 26px 10px", background: `linear-gradient(160deg, ${color}55, ${C.raised} 60%)`,
                    border: `4px solid ${color}`, boxShadow: "0 30px 60px rgba(0,0,0,.6)" }} />
      <div style={{ position: "absolute", left: 0, top: 0, bottom: 0, width: 34, borderRadius: "10px 0 0 10px", background: color, opacity: 0.85 }} />
      <div style={{ position: "absolute", left: 64, right: 26, top: 40 }}>
        <div style={{ font: `800 74px "${FONT.mono}"`, color: C.text }}>hello</div>
        <div style={{ font: `800 34px "${FONT.ui}"`, color, marginTop: 10 }}>{edition}</div>
        <div style={{ font: `700 30px/1.5 "${FONT.mono}"`, color: C.muted, marginTop: 40, wordBreak: "break-all" }}>{bytes}</div>
      </div>
    </div>
  );

export const CBook: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const printed = at(line, "printed"), linux = at(line, "linux"), again = at(line, "again");
  const machine = pop(frame, linux - 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={78}>A compiled <span style={{ color: C.blue }}>C</span> program</Big>
      </div>
      <Book x={70} y={320} edition="Windows x64 edition" color={C.blue} bytes="48 83 EC 28 48 8D 0D …" show={pop(frame, Math.min(3, printed - 8))} />
      <Book x={610} y={320} edition="Linux x64 edition" color={C.amber} bytes="55 48 89 E5 48 8D 3D …" show={pop(frame, again)} />
      {machine > 0.01 && (
        <Card x={290} y={920} w={500} color={C.amber} style={{ transform: `scale(${machine})`, padding: "26px 0", textAlign: "center" }}>
          <div style={{ font: `800 60px "${FONT.display}"`, color: C.text }}>Linux PC</div>
          <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted, marginTop: 6 }}>reads ELF files only</div>
        </Card>
      )}
      <Arrow a={[270, 830]} b={[440, 930]} color={C.red} progress={ramp(frame, linux, 8)} />
      <Arrow a={[810, 830]} b={[640, 930]} color={C.green} progress={ramp(frame, again + 4, 8)} />
      <Stamp text="can't run" color={C.red} at={linux + 8} x={280} y={700} />
      <Stamp text="recompile" color={C.green} at={again + 10} x={800} y={700} rotate={7} />
      <Sfx at={Math.min(3, printed - 8)} name="pop" />
      <Sfx at={linux + 8} name="buzz" />
      <Sfx at={again} name="pop" />
      <Sfx at={again + 10} name="hit" volume={0.6} />
    </>
  );
};

const JAVA_KEYWORDS = new Set(["public", "class", "static", "void", "int", "for", "new", "return"]);
/** One line of Java in editor colours. */
function paintJava(code: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /(\/\/.*$|"[^"]*"|\b\d+\b|\b[A-Za-z_][A-Za-z0-9_]*\b|\s+|.)/g;
  let m: RegExpExecArray | null;
  let n = 0;
  while ((m = re.exec(code))) {
    const tok = m[0];
    let color = C.text;
    if (tok.startsWith("//")) color = C.muted;
    else if (tok.startsWith('"')) color = C.green;
    else if (/^\d+$/.test(tok)) color = C.purple;
    else if (JAVA_KEYWORDS.has(tok)) color = C.pink;
    else if (/^[A-Z]/.test(tok)) color = C.blue;
    out.push(<span key={n++} style={{ color }}>{tok}</span>);
  }
  return out;
}

const HELLO = ["public class Hello {", "  public static void main(String[] args) {", '    System.out.println("Hello from the JVM");', "  }", "}"];

const Window: React.FC<{ title: string; x: number; y: number; w: number; children: React.ReactNode; style?: React.CSSProperties }> =
  ({ title, x, y, w, children, style }) => (
    <div style={{ position: "absolute", left: x, top: y, width: w, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  boxShadow: "0 30px 70px rgba(0,0,0,.6)", overflow: "hidden", ...style }}>
      <div style={{ display: "flex", alignItems: "center", gap: 12, padding: "14px 22px", background: C.raised, borderBottom: `2px solid ${C.border}` }}>
        {[C.red, C.amber, C.green].map((c) => <div key={c} style={{ width: 16, height: 16, borderRadius: 8, background: c }} />)}
        <span style={{ marginLeft: 14, font: `700 24px "${FONT.mono}"`, color: C.muted }}>{title}</span>
      </div>
      <div style={{ padding: "16px 22px", font: `400 27px/1.5 "${FONT.mono}"`, whiteSpace: "pre" }}>{children}</div>
    </div>
  );

export const Bytecode: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const once = at(line, "once"), speaks = at(line, "processor"), bytes = at(line, "4"), cafe = at(line, "cafebabe");
  const hexOn = frame >= bytes - 6;
  const glow = frame >= cafe ? 0.5 + 0.5 * Math.sin((frame - cafe) / 4) : 0;
  return (
    <>
      <Window title="Hello.java" x={40} y={180} w={1000}>
        {HELLO.map((l, n) => <div key={n}>{paintJava(l)}</div>)}
      </Window>
      <Arrow a={[300, 470]} b={[300, 600]} color={C.purple} progress={ramp(frame, once - 4, 8)} label="javac" />
      <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, once + 2, 0, 8) }}>
        <ClassFile x={185} y={600} scale={0.8} />
      </div>
      {["x86-64", "ARM64", "x86-64"].map((cpu, n) => {
        const p = pop(frame, speaks + n * 4);
        return p > 0.01 ? (
          <div key={n} style={{ position: "absolute", left: 560 + (n % 2) * 230, top: 600 + n * 110, transform: `scale(${p})`,
                                display: "flex", alignItems: "center", gap: 14 }}>
            <div style={{ width: 96, height: 96, borderRadius: 14, background: "#1d2533", border: `3px solid ${C.muted}`,
                          display: "flex", alignItems: "center", justifyContent: "center", font: `700 20px "${FONT.mono}"`, color: C.muted }}>{cpu}</div>
            <div style={{ font: `800 64px "${FONT.display}"`, color: C.red }}>?</div>
          </div>
        ) : null;
      })}
      {hexOn && (
        <Window title="xxd Hello.class" x={40} y={1040} w={1000} style={{ ...slide(frame, bytes - 6, 0, 8) }}>
          <span style={{ color: C.muted }}>00000000: </span>
          {["cafe", "babe", "0000", "003d", "001d", "0a00"].map((b, n) => {
            const shown = frame >= bytes - 2 + n * 3;
            const magic = n < 2;
            return (
              <span key={n} style={{ opacity: shown ? 1 : 0, color: magic ? C.gold : C.text, fontWeight: magic ? 700 : 400,
                                     textShadow: magic ? `0 0 ${24 * glow}px ${C.gold}` : "none" }}>{b} </span>
            );
          })}
        </Window>
      )}
      {frame >= cafe - 2 && (
        <div style={{ position: "absolute", left: 0, right: 0, top: 915, textAlign: "center", transform: `scale(${pop(frame, cafe - 2)})` }}>
          <Big size={110} color={C.gold} style={{ letterSpacing: 4, textShadow: `0 0 ${40 * glow}px ${C.gold}` }}>CAFEBABE</Big>
        </div>
      )}
      <Sfx at={once - 4} name="whoosh" />
      <Sfx at={once + 2} name="pop" />
      {[0, 1, 2].map((n) => <Sfx key={n} at={speaks + n * 4} name="pop" volume={0.6} />)}
      {[0, 1, 2, 3, 4, 5].map((n) => <Sfx key={`t${n}`} at={bytes - 2 + n * 3} name="tick" />)}
      <Sfx at={cafe - 2} name="ding" />
    </>
  );
};

export const Interpreters: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const own = at(line, "interpreter"), built = at(line, "built"), reading = at(line, "reading"), language = at(line, "language");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Big size={62}>Every system gets its own</Big>
        <Big size={96} color={C.yellow}>interpreter</Big>
      </div>
      <ClassFile x={425} y={380} scale={0.72} />
      {SYSTEMS.map((os, n) => (
        <React.Fragment key={os}>
          <Arrow a={[540, 680]} b={[JVM_X[n] + 150, 735]} color={OS[os].color} progress={ramp(frame, reading + n * 3, 8)} />
          <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, own + n * 4, n === 1 ? 0 : (n ? 260 : -260), 10) }}>
            <Jvm os={os} x={JVM_X[n]} y={720} scale={0.9} glow={frame >= built ? 0.5 : 0} />
          </div>
          {frame >= language - 4 && (
            <div style={{ position: "absolute", left: JVM_X[n] + 10, top: 950, width: 280, transform: `scale(${pop(frame, language - 4 + n * 4)})`,
                          borderRadius: "8px 26px 26px 26px", background: C.raised, border: `3px solid ${OS[os].color}`, padding: "16px 18px" }}>
              <div style={{ font: `700 30px "${FONT.mono}"`, color: C.text, whiteSpace: "nowrap" }}>{OS[os].native}</div>
              <div style={{ font: `700 22px "${FONT.mono}"`, color: C.muted, marginTop: 6 }}>{OS[os].cpu} machine code</div>
            </div>
          )}
          <Sfx at={own + n * 4} name="whoosh" volume={0.5} />
          <Sfx at={language - 4 + n * 4} name="pop" volume={0.7} />
        </React.Fragment>
      ))}
    </>
  );
};

export const Downloads: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const rows: [string, string, string][] = [["windows", "Windows x64", ".msi"], ["mac", "macOS ARM64", ".pkg"], ["linux", "Linux x64", ".tar.gz"]];
  const file = at(line, "class"), jdk = at(line, "jdk");
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, ...slide(frame, 0, -120, 8) }}>
        <Big size={84}>Download JDK 17</Big>
      </div>
      {rows.map(([word, name, ext], n) => {
        const when = at(line, word);
        const lit = frame >= when - 2;
        return (
          <React.Fragment key={name}>
            <Card x={60} y={330 + n * 170} w={960} h={140} color={lit ? Object.values(OS)[n].color : C.border}
                  style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0 34px",
                           transform: `${slide(frame, Math.min(jdk, 6) + n * 4, 200, 8).transform} scale(${lit ? 1 + 0.03 * pop(frame, when - 2) : 0.97})`,
                           opacity: slide(frame, Math.min(jdk, 6) + n * 4, 200, 8).opacity * (lit ? 1 : 0.55) }}>
              <span style={{ font: `800 50px "${FONT.display}"`, color: C.text }}>{name}</span>
              <span style={{ display: "flex", alignItems: "center", gap: 20 }}>
                <span style={{ font: `700 32px "${FONT.mono}"`, color: C.muted }}>{ext}</span>
                <span style={{ width: 70, height: 70, borderRadius: 35, background: BRAND, display: "flex", alignItems: "center",
                               justifyContent: "center", font: `800 40px "${FONT.ui}"`, color: "#fff" }}>↓</span>
              </span>
            </Card>
            <Sfx at={when - 2} name="pop" volume={0.7} />
          </React.Fragment>
        );
      })}
      <div style={{ position: "absolute", left: 0, top: 0, ...slide(frame, file - 4, 0, 8) }}>
        <ClassFile x={425} y={880} scale={0.8} color={C.green} tag="1 file" />
      </div>
      <Stamp text="SAME FILE ✓" color={C.green} at={file + 6} x={540} y={1010} rotate={-6} />
      <Sfx at={file + 6} name="ding" />
    </>
  );
};

export const Answer: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const byte = at(line, "bytecode"), jvm = at(line, "jvm"), second = at(line, "second"), possible = at(line, "possible");
  const rows: [string, string, string, string, number][] = [
    ["①", "Bytecode", "platform INDEPENDENT", C.green, byte], ["②", "JVM", "platform DEPENDENT", C.amber, jvm]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.amber} size={34}>THE INTERVIEW ANSWER</Pill>
      </div>
      {rows.map(([num, name, verdict, color, when], n) => (
        <Card key={name} x={60} y={330 + n * 400} w={960} h={270} color={frame >= when ? color : C.border}
              style={{ padding: "34px 40px", ...slide(frame, when - 4, -200, 8) }}>
          <div style={{ display: "flex", alignItems: "baseline", gap: 24 }}>
            <span style={{ font: `800 60px "${FONT.display}"`, color }}>{num}</span>
            <span style={{ font: `800 92px "${FONT.display}"`, color: C.text, letterSpacing: -2 }}>{name}</span>
          </div>
          <div style={{ font: `800 54px "${FONT.ui}"`, color, marginTop: 18 }}>{verdict}</div>
        </Card>
      ))}
      <Arrow a={[540, 722]} b={[540, 608]} color={C.yellow} progress={ramp(frame, second, 10)} label="② makes ① possible" />
      {frame >= possible && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 1090, textAlign: "center", transform: `scale(${pop(frame, possible)})` }}>
          <Big size={64} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>Different JVM. Same bytecode.</Big>
        </div>
      )}
      <Sfx at={byte - 4} name="pop" />
      <Sfx at={jvm - 4} name="pop" />
      <Sfx at={second} name="whoosh" />
      <Sfx at={possible} name="ding" />
    </>
  );
};

const LOOP: [string, string][] = [["4", "iload_2"], ["5", "iconst_3"], ["6", "if_icmpge  19"], ["9", "iload_1"], ["10", "iload_2"],
  ["11", "iadd"], ["12", "istore_1"], ["13", "iinc  2, 1"], ["16", "goto  4"]];

export const Next: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const inside = at(line, "inside"), loops = at(line, "loops");
  const follow = pop(frame, 4);
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190, display: "flex", alignItems: "center", gap: 30 }}>
        <Big size={110} style={{ background: BRAND, WebkitBackgroundClip: "text", color: "transparent" }}>NEXT · 1.2</Big>
      </div>
      <div style={{ position: "absolute", left: 60, top: 330 }}>
        <Big size={64}>Inside the class file:</Big>
        <Big size={64} color={C.red}>no loops</Big>
      </div>
      <Window title="javap -c Loop   (a for loop, compiled)" x={40} y={500} w={1000} style={{ ...slide(frame, inside - 4, 0, 8) }}>
        {LOOP.map(([pc, op], n) => {
          const hot = frame >= loops && (op.startsWith("goto") || op.startsWith("if_"));
          return (
            <div key={pc} style={{ opacity: frame >= inside + n * 2 ? 1 : 0, color: hot ? C.yellow : C.text,
                                   background: hot ? `${C.yellow}22` : "transparent" }}>
              <span style={{ color: C.muted }}>{pc.padStart(3)}: </span>{op}
            </div>
          );
        })}
      </Window>
      <div style={{ position: "absolute", left: 300, top: 1150, transform: `scale(${follow * (1 + 0.04 * Math.sin(frame / 4))})`,
                    width: 480, borderRadius: 999, padding: "22px 0", textAlign: "center", background: BRAND,
                    font: `800 50px "${FONT.display}"`, color: "#fff", boxShadow: "0 20px 50px rgba(255,77,141,.35)" }}>
        Follow for 1.2
      </div>
      <Sfx at={4} name="pop" />
      <Sfx at={loops} name="hit" volume={0.5} />
    </>
  );
};

export const Question: React.FC<SceneProps> = ({ line }) => {
  const frame = useCurrentFrame();
  const compiled = at(line, "compiled"), interpreted = at(line, "interpreted"), comment = at(line, "comment");
  const opts: [string, string, string, number][] = [["A", "Compiled", C.blue, compiled], ["B", "Interpreted", C.purple, interpreted]];
  return (
    <>
      <div style={{ position: "absolute", left: 60, top: 190 }}>
        <Pill color={C.yellow} size={34}>QUICK TEST</Pill>
        <Big size={100} style={{ marginTop: 34 }}>Is Java…</Big>
      </div>
      {opts.map(([key, name, color, when], n) => (
        <Card key={key} x={60} y={470 + n * 230} w={960} h={190} color={color}
              style={{ display: "flex", alignItems: "center", gap: 34, padding: "0 40px", transform: `scale(${pop(frame, when - 4)})` }}>
          <span style={{ width: 110, height: 110, borderRadius: 55, background: color, display: "flex", alignItems: "center", justifyContent: "center",
                         font: `800 64px "${FONT.display}"`, color: "#0a0d12" }}>{key}</span>
          <span style={{ font: `800 84px "${FONT.display}"`, color: C.text }}>{name}{n ? "?" : ""}</span>
        </Card>
      ))}
      {frame >= comment - 2 && (
        <div style={{ position: "absolute", left: 60, right: 60, top: 990, transform: `scale(${pop(frame, comment - 2)})`,
                      display: "flex", alignItems: "center", gap: 22, borderRadius: 30, background: C.surface,
                      border: `3px solid ${C.border}`, padding: "24px 30px" }}>
          <div style={{ width: 72, height: 72, borderRadius: 36, background: BRAND, flex: "none" }} />
          <div style={{ font: `700 44px "${FONT.ui}"`, color: C.text }}>
            Comment A or B
            <span style={{ opacity: Math.floor(frame / 8) % 2 ? 1 : 0, color: C.yellow }}> |</span>
          </div>
        </div>
      )}
      <Sfx at={compiled - 4} name="pop" />
      <Sfx at={interpreted - 4} name="pop" />
      <Sfx at={comment - 2} name="ding" volume={0.6} />
    </>
  );
};
