// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar, paintJava } from "../ui";

export const V2_5Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="2.5" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 116px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Why does this</div>
      <div style={{ color: C.red }}>line throw?</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 640, width: 900, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "26px 30px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", font: `700 44px/1.5 "${FONT.mono}"`, color: C.text }}>
      <div>{paintJava("Integer cached = null;")}</div>
      <div>{paintJava("Integer r = flag ? cached : 0;")}</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 900 }}>
      <span style={{ display: "inline-block", font: `800 60px "${FONT.mono}"`, color: "#fff", background: C.red, borderRadius: 18, padding: "12px 26px" }}>
        NullPointerException
      </span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1060, font: `800 66px "${FONT.display}"`, color: C.yellow }}>No method call in sight.</div>
    <div style={{ position: "absolute", left: 70, top: 1170, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Autoboxing, in about a minute</div>
  </AbsoluteFill>
);
