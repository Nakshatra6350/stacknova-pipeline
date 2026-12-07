// One Java Under the Hood video: every scene from its line's start to the next line's start, the
// narration, word-by-word captions, the music bed and a whoosh on every cut. One video for both the
// Instagram Reel and the YouTube Short: it ends on a question, not a keyword.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { Shot } from "../LastSeat";
import { C } from "../theme";
import { FPS, Line, TAIL, Timeline, frames } from "../timeline";
import { Backdrop } from "../ui";
import { Bed, NoLigatures, SeriesBar, Sfx, WordCaptions } from "./ui";

export const shortDuration = (tl: Timeline) => frames(tl.duration + TAIL);

export const JavaShort: React.FC<{ tl: Timeline; audio: string; part: string; glow: Record<string, string>;
                                   scenes: Record<string, React.FC<{ line: Line }>> }> =
  ({ tl, audio, part, glow, scenes }) => {
    const duration = shortDuration(tl);
    return (
      <AbsoluteFill style={{ background: C.bg }}>
        <NoLigatures />
        {tl.lines.map((line, n) => {
          const from = n === 0 ? 0 : frames(line.start);
          const to = n === tl.lines.length - 1 ? duration : frames(tl.lines[n + 1].start);
          const Scene = scenes[line.scene];
          if (!Scene) throw new Error(`no scene called ${line.scene}`);
          // a scene's own clock starts at its line's start (the first one at frame 0)
          return (
            <Sequence key={line.id} from={from} durationInFrames={to - from} name={`${line.id} ${line.scene}`}>
              <Backdrop glow={glow[line.scene]} />
              <Shot len={to - from} first={n === 0}><Scene line={{ ...line, start: from / FPS }} /></Shot>
              {n > 0 && <Sfx at={0} name="whoosh" volume={0.6} />}
            </Sequence>
          );
        })}
        <SeriesBar part={part} />
        <WordCaptions timeline={tl} />
        <Audio src={staticFile(audio)} />
        <Bed />
      </AbsoluteFill>
    );
  };
