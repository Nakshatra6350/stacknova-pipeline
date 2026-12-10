// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, NoLigatures, SeriesBar } from "../ui";

export const V3_4Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <NoLigatures />
    <Backdrop glow={C.amber} />
    <SeriesBar part="3.4" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 110px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>Two Strings,</div>
      <div style={{ color: C.amber }}>one hash code</div>
    </div>
    {["\"Aa\"", "\"BB\""].map((s, n) => (
      <div key={s} style={{ position: "absolute", left: 70, top: 640 + n * 130, display: "flex", alignItems: "baseline", gap: 24,
                            font: `800 72px "${FONT.mono}"` }}>
        <span><span style={{ color: C.green }}>{s}</span><span style={{ color: C.muted, fontSize: 52 }}>.hashCode()</span></span>
        <span style={{ color: C.muted, fontSize: 52 }}>→</span>
        <span style={{ color: C.amber }}>2112</span>
      </div>
    ))}
    <div style={{ position: "absolute", left: 70, top: 1000, font: `800 66px "${FONT.display}"`, color: C.yellow }}>So which case runs?</div>
    <div style={{ position: "absolute", left: 70, top: 1110, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Java control flow, in about a minute</div>
  </AbsoluteFill>
);
