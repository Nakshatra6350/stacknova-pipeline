// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, NoLigatures, SeriesBar, paintJava } from "../ui";

export const V3_1Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <NoLigatures />
    <Backdrop glow={C.red} />
    <SeriesBar part="3.1" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 106px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Why does this loop</div>
      <div style={{ color: C.red }}>never end?</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 640, width: 900, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "26px 30px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", font: `700 46px/1.5 "${FONT.mono}"`, color: C.text }}>
      <div>{paintJava("for (byte b = 0; b < 200; b++)")}</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 840, display: "flex", gap: 26, alignItems: "baseline", font: `800 74px "${FONT.mono}"` }}>
      <span style={{ color: C.green }}>127</span>
      <span style={{ color: C.muted, fontSize: 60 }}>→</span>
      <span style={{ color: C.red }}>-128</span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1000, font: `800 66px "${FONT.display}"`, color: C.yellow }}>It never reaches 200.</div>
    <div style={{ position: "absolute", left: 70, top: 1110, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Java control flow, in about a minute</div>
  </AbsoluteFill>
);
