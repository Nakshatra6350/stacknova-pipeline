// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar } from "../ui";

export const V1_3Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.red} />
    <SeriesBar part="1.3" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 130px/1.02 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Can you</div>
      <div>replace</div>
      <div style={{ font: `800 104px/1.3 "${FONT.mono}"`, color: C.yellow, letterSpacing: 0 }}>String?</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 870, width: 860, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "22px 32px", boxShadow: "0 30px 70px rgba(0,0,0,.6)", font: `400 40px/1.6 "${FONT.mono}"`, color: C.text }}>
      <div style={{ color: C.muted }}>// my String: length() = 42</div>
      <div><span style={{ color: C.green }}>$ </span>java Main</div>
      <div style={{ color: C.green }}>"hello".length() = 5</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1190, font: `800 74px "${FONT.display}"`, color: C.red }}>3 tries. 3 fails.</div>
    <div style={{ position: "absolute", left: 70, top: 1310, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>The interview answer, in under a minute</div>
  </AbsoluteFill>
);
