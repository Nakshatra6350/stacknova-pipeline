// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar } from "../ui";

export const V2_4Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="2.4" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 150px/1.1 "${FONT.mono}"`, color: C.text }}>
      <div>0.1 + 0.2</div>
      <div style={{ color: C.red }}>≠ 0.3</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 720, width: 900, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "26px 34px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", font: `800 62px "${FONT.mono}"`, color: C.text }}>
      0.3000000000000000<span style={{ color: C.red }}>4</span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 920, font: `800 74px "${FONT.display}"`, color: C.text }}>
      $4.35 → <span style={{ color: C.red }}>434¢</span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1060, font: `800 64px "${FONT.display}"`, color: C.red }}>Never store money in a double.</div>
    <div style={{ position: "absolute", left: 70, top: 1170, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Floating point, in under a minute</div>
  </AbsoluteFill>
);
