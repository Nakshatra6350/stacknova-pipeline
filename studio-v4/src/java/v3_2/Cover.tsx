// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, NoLigatures, SeriesBar, paintJava } from "../ui";

export const V3_2Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <NoLigatures />
    <Backdrop glow={C.amber} />
    <SeriesBar part="3.2" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 116px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>javac flips</div>
      <div style={{ color: C.amber }}>your if</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 640, width: 900, display: "flex", alignItems: "center", gap: 30 }}>
      <div style={{ borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`, padding: "22px 30px",
                    font: `700 52px "${FONT.mono}"`, color: C.text }}>{paintJava("if (x > 5)")}</div>
      <span style={{ font: `800 60px "${FONT.ui}"`, color: C.muted }}>→</span>
      <div style={{ borderRadius: 24, background: "#0d1117", border: `3px solid ${C.amber}`, padding: "22px 30px",
                    font: `700 52px "${FONT.mono}"`, color: C.amber }}>if_icmple</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 840, font: `800 74px "${FONT.mono}"`, color: C.red }}>jump if x &lt;= 5</div>
    <div style={{ position: "absolute", left: 70, top: 1000, font: `800 66px "${FONT.display}"`, color: C.yellow }}>Bytecode has no if.</div>
    <div style={{ position: "absolute", left: 70, top: 1110, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Java control flow, in about a minute</div>
  </AbsoluteFill>
);
