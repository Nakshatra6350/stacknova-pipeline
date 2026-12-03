// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar } from "../ui";

// java Warm: us per call, rounds 1 to 12 (content/java/1.5-warm-up/samples/Warm.java)
const JIT = [30.1, 7.4, 7.2, 7.3, 7.3, 14.5, 11.9, 1.9, 2.0, 1.9, 2.0, 2.1];

export const V1_5Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="1.5" />
    <div style={{ position: "absolute", left: 70, top: 320, font: `800 116px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Why is Java</div>
      <div style={{ color: C.red }}>slow</div>
      <div>at first?</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 760, width: 900, height: 380 }}>
      {JIT.map((v, n) => (
        <div key={n} style={{ position: "absolute", left: n * 75 + 10, bottom: 0, width: 52, height: 360 * (v / 32), borderRadius: 10,
                              background: n === 0 ? C.red : n < 7 ? C.amber : C.green }} />
      ))}
      <div style={{ position: "absolute", left: 0, top: -10, font: `800 44px "${FONT.mono}"`, color: C.red, paddingLeft: 80 }}>30.1 µs</div>
      <div style={{ position: "absolute", right: 0, bottom: 70, font: `800 44px "${FONT.mono}"`, color: C.green }}>1.9 µs</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1180, font: `800 74px "${FONT.display}"`, color: C.green }}>15× faster. Same code.</div>
    <div style={{ position: "absolute", left: 70, top: 1300, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>The JIT, measured on JDK 17</div>
  </AbsoluteFill>
);
