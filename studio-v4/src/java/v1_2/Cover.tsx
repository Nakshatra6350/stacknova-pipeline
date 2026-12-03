// The Reel's cover: the hook, inside the middle 3:4 that Instagram's profile grid shows.
import React from "react";
import { AbsoluteFill } from "remotion";
import { C, FONT } from "../../theme";
import { Backdrop } from "../../ui";
import { BRAND, SeriesBar } from "../ui";

const ROWS: [string, string, string][] = [["4", "iload_2", C.text], ["6", "if_icmpge  19", C.amber], ["…", "", C.muted], ["16", "goto  4", C.yellow]];

export const V1_2Cover: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    <Backdrop glow={C.yellow} />
    <SeriesBar part="1.2" />
    <div style={{ position: "absolute", left: 70, top: 320, font: `800 150px/1.0 "${FONT.display}"`, letterSpacing: -4, color: C.text }}>
      <div>Your</div>
      <div style={{ color: C.yellow, margin: "8px 0" }}>for loop</div>
      <div>doesn't</div>
      <div style={{ color: C.red }}>exist.</div>
    </div>
    <div style={{ position: "absolute", left: 70, top: 1000, width: 700, borderRadius: 24, background: "#0d1117", border: `3px solid ${C.border}`,
                  padding: "18px 30px", boxShadow: "0 30px 70px rgba(0,0,0,.6)" }}>
      <div style={{ font: `700 26px "${FONT.mono}"`, color: C.muted, marginBottom: 6 }}>javap -c Loop</div>
      {ROWS.map(([pc, op, color]) => (
        <div key={pc} style={{ font: `400 44px/1.5 "${FONT.mono}"`, color, whiteSpace: "pre" }}>
          <span style={{ color: C.muted }}>{pc === "…" ? "  ⋮" : `${pc.padStart(3)}: `}</span>{op}
        </div>
      ))}
    </div>
    <svg style={{ position: "absolute", left: 0, top: 0, width: 1080, height: 1920 }}>
      <path d="M 450 1289 C 700 1289 700 1091 480 1091" fill="none" stroke={C.yellow} strokeWidth={9} strokeLinecap="round" />
      <polygon points="456,1091 486,1075 486,1107" fill={C.yellow} />
    </svg>
    <div style={{ position: "absolute", left: 70, top: 1390, font: `800 44px "${FONT.ui}"`, background: BRAND,
                  WebkitBackgroundClip: "text", color: "transparent" }}>What javac really writes, in 50 seconds</div>
  </AbsoluteFill>
);
