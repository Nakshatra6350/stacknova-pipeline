// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, NoLigatures, SeriesBar } from "../ui";

export const V3_3Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <NoLigatures />
    <Backdrop glow={C.amber} />
    <SeriesBar part="3.3" />
    <div style={{ position: "absolute", left: 70, top: 330, font: `800 116px/1.04 "${FONT.display}"`, letterSpacing: -3, color: C.text }}>
      <div>One more case</div>
      <div style={{ color: C.amber }}>changes it</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 640, display: "flex", alignItems: "center", gap: 26, font: `800 60px "${FONT.mono}"` }}>
      <span style={{ color: C.blue }}>tableswitch</span>
      <span style={{ color: C.muted }}>→</span>
      <span style={{ color: C.amber }}>lookupswitch</span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 790, font: `800 54px "${FONT.mono}"`, color: C.text }}>
      case 1 … 10 <span style={{ color: C.amber }}>+ case 1000000</span>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1000, font: `800 66px "${FONT.display}"`, color: C.yellow }}>How a switch really runs.</div>
    <div style={{ position: "absolute", left: 70, top: 1110, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>Java control flow, in about a minute</div>
  </AbsoluteFill>
);
