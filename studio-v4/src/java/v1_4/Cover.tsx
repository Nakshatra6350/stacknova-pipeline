// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar, paintJava } from "../ui";

export const V1_4Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="1.4" />
    <div style={{ position: "absolute", left: 70, top: 320, font: `800 116px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>"Primitives</div>
      <div>live on the</div>
      <div>stack."</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 720, transform: "rotate(-6deg)", border: `10px solid ${C.red}`, borderRadius: 22,
                  padding: "8px 34px", font: `800 120px "${FONT.display}"`, color: C.red, background: "rgba(10,13,18,.85)" }}>HALF WRONG</div>
    <div style={{ position: "absolute", left: 70, top: 1000, width: 860, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "22px 32px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", font: `400 44px/1.6 "${FONT.mono}"`, color: C.text }}>
      <div>{paintJava("int count;")}   <span style={{ color: C.green }}>→ stack</span></div>
      <div>{paintJava("class P { int x; }")}   <span style={{ color: C.amber }}>→ heap</span></div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1250, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Where Java variables really live</div>
  </AbsoluteFill>
);
