// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar, paintJava } from "../ui";

export const V2_3Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="2.3" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 120px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Why doesn't</div>
      <div>this <span style={{ color: C.yellow }}>compile?</span></div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 640, width: 900, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "26px 34px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", font: `700 70px/1.5 "${FONT.mono}"`, color: C.text }}>
      <div>{paintJava("byte b = 10;")}</div>
      <div style={{ textDecoration: `underline wavy ${C.red} 5px`, textUnderlineOffset: 16 }}>{paintJava("b = b + 1;")}</div>
      <div>{paintJava("b += 1;")} <span style={{ color: C.green }}>✓</span></div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1060, font: `800 70px "${FONT.display}"`, color: C.yellow }}>The hidden cast: i2b</div>
    <div style={{ position: "absolute", left: 70, top: 1180, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Numeric promotion, in under a minute</div>
  </AbsoluteFill>
);
