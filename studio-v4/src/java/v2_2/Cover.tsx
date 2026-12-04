// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar } from "../ui";

export const V2_2Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="2.2" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 92px/1.2 "${FONT.mono}"`, color: C.text }}>
      <div>Integer.</div>
      <div style={{ color: C.yellow }}>MAX_VALUE</div>
      <div>+ 1 = ?</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 760, width: 900, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "26px 34px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", font: `800 64px/1.5 "${FONT.mono}"`, color: C.text }}>
      <div>2,147,483,647</div>
      <div style={{ color: C.red }}>-2,147,483,648</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1080, font: `800 76px "${FONT.display}"`, color: C.red }}>No error. No warning.</div>
    <div style={{ position: "absolute", left: 70, top: 1200, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Java overflow, and a real JDK bug</div>
  </AbsoluteFill>
);
