// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, Jvm, SeriesBar } from "../ui";

export const V1_1Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="1.1" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 130px/1.0 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Java is</div>
      <div style={{ font: `800 250px/1.0 "${FONT.display}"`, color: C.red, margin: "6px 0" }}>NOT</div>
      <div>platform</div>
      <div>independent.</div>
    </div>
    {(["Windows", "macOS", "Linux"] as const).map((os, n) => <Jvm key={os} os={os} x={[40, 390, 740][n]} y={1050} scale={0.9} glow={0.4} />)}
    <div style={{ position: "absolute", left: 70, top: 1300, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>The interview answer, in 50 seconds</div>
  </AbsoluteFill>
);
