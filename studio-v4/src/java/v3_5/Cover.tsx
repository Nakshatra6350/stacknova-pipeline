// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, NoLigatures, SeriesBar } from "../ui";

export const V3_5Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <NoLigatures />
    <Backdrop glow={C.green} />
    <SeriesBar part="3.5" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 104px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Compiling a loop</div>
      <div style={{ color: C.green }}>while it runs</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 640, width: 900, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "22px 30px", font: `700 40px "${FONT.mono}"`, color: C.yellow, whiteSpace: "pre" }}>
      {"68  %  4  Hot::main @ 9"}
    </div>
    <div style={{ position: "absolute", left: 70, top: 830, display: "flex", gap: 40, alignItems: "baseline", font: `800 70px "${FONT.mono}"` }}>
      <span style={{ color: C.green }}>2 s</span>
      <span style={{ color: C.muted, fontSize: 50 }}>vs</span>
      <span style={{ color: C.red }}>30 s</span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1000, font: `800 66px "${FONT.display}"`, color: C.yellow }}>On-Stack Replacement.</div>
    <div style={{ position: "absolute", left: 70, top: 1110, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Java control flow, in about a minute</div>
  </AbsoluteFill>
);
