// Java Under the Hood 1.2, "Your for loop doesn't exist": every scene from its line's start to the
// next line's start, the narration, word-by-word captions, the music bed and a whoosh on every cut.
// One video for both the Instagram Reel and the YouTube Short: it ends on a question, not a keyword.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timeline from "../../../public/java/1.2-no-loops/timeline.json";
import { Shot } from "../../LastSeat";
import { C } from "../../theme";
import { FPS, Line, TAIL, Timeline, frames } from "../../timeline";
import { Backdrop } from "../../ui";
import { Bed, SeriesBar, Sfx, WordCaptions } from "../ui";
import { Answer, Hook, Iadd, Javap, Next, Plates, Question, Slots, Twist } from "./scenes";

const TL = timeline as Timeline;
export const v1_2Duration = frames(TL.duration + TAIL);

const GLOW: Record<string, string> = {
  hook: C.red, javap: C.yellow, plates: C.purple, iadd: C.blue, slots: C.red, twist: C.green, answer: C.amber, next: C.pink,
  question: C.yellow,
};

function scene(line: Line) {
  switch (line.scene) {
    case "hook": return <Hook line={line} />;
    case "javap": return <Javap line={line} />;
    case "plates": return <Plates line={line} />;
    case "iadd": return <Iadd line={line} />;
    case "slots": return <Slots line={line} />;
    case "twist": return <Twist line={line} />;
    case "answer": return <Answer line={line} />;
    case "next": return <Next line={line} />;
    case "question": return <Question line={line} />;
    default: throw new Error(`no scene called ${line.scene}`);
  }
}

export const V1_2: React.FC = () => (
  <AbsoluteFill style={{ background: C.bg }}>
    {TL.lines.map((line, n) => {
      const from = n === 0 ? 0 : frames(line.start);
      const to = n === TL.lines.length - 1 ? v1_2Duration : frames(TL.lines[n + 1].start);
      // a scene's own clock starts at its line's start (the first one at frame 0)
      const shifted = { ...line, start: from / FPS };
      return (
        <Sequence key={line.id} from={from} durationInFrames={to - from} name={`${line.id} ${line.scene}`}>
          <Backdrop glow={GLOW[line.scene]} />
          <Shot len={to - from} first={n === 0}>{scene({ ...shifted, words: line.words })}</Shot>
          {n > 0 && <Sfx at={0} name="whoosh" volume={0.6} />}
        </Sequence>
      );
    })}
    <SeriesBar part="1.2" />
    <WordCaptions timeline={TL} />
    <Audio src={staticFile("java/1.2-no-loops/narration.wav")} />
    <Bed />
  </AbsoluteFill>
);
