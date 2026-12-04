// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar } from "../ui";

export const V2_1Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.yellow} />
    <SeriesBar part="2.1" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 120px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Why does a</div>
      <div><span style={{ color: C.yellow }}>byte</span> stop</div>
      <div>at 127?</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 800, width: 900, display: "flex", justifyContent: "space-between",
                  font: `800 96px "${FONT.mono}"` }}>
      <span style={{ color: C.red }}>-128</span>
      <span style={{ color: C.muted }}>…</span>
      <span style={{ color: C.green }}>127</span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 950, width: 900, height: 12, borderRadius: 6, background: BRAND }} />
    <div style={{ position: "absolute", left: 70, top: 1010, font: `700 48px "${FONT.mono}"`, color: C.text }}>
      <div><span style={{ color: C.red }}>1000 0000</span> = -128</div>
      <div><span style={{ color: C.green }}>0111 1111</span> = 127</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1220, font: `800 70px "${FONT.display}"`, color: C.red }}>Not "one bit is the sign".</div>
    <div style={{ position: "absolute", left: 70, top: 1330, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Two's complement, in under a minute</div>
  </AbsoluteFill>
);
