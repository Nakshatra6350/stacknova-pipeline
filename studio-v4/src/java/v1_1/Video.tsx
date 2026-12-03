// Java Under the Hood 1.1, "Java is NOT platform independent": every scene from its line's start to
// the next line's start, the narration, word-by-word captions, the music bed and a whoosh on every
// cut. Two openings for the owner to pick from: "a" (the claim) and "b" (the interview question).
// One video for both the Instagram Reel and the YouTube Short: it ends on a question, not a keyword.
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import timelineA from "../../../public/java/1.1-not-independent/timeline.json";
import timelineB from "../../../public/java/1.1-not-independent/timeline-b.json";
import { Shot } from "../../LastSeat";
import { C } from "../../theme";
import { FPS, Line, TAIL, Timeline, frames } from "../../timeline";
import { Backdrop } from "../../ui";
import { Bed, SeriesBar, Sfx, WordCaptions } from "../ui";
import { Answer, Bytecode, CBook, Downloads, Hook, Interpreters, Next, Question, Split } from "./scenes";

export const V1_1_VERSIONS = {
  a: { tl: timelineA as Timeline, audio: "java/1.1-not-independent/narration.wav" },
  b: { tl: timelineB as Timeline, audio: "java/1.1-not-independent/narration-b.wav" },
};
export const v1_1Duration = (tl: Timeline) => frames(tl.duration + TAIL);

const GLOW: Record<string, string> = {
  hook: C.red, split: C.green, cbook: C.blue, bytecode: C.gold, interpreters: C.purple, downloads: C.blue,
  answer: C.amber, next: C.pink, question: C.yellow,
};

function scene(line: Line, variant: string) {
  switch (line.scene) {
    case "hook": return <Hook line={line} variant={variant} />;
    case "split": return <Split line={line} />;
    case "cbook": return <CBook line={line} />;
    case "bytecode": return <Bytecode line={line} />;
    case "interpreters": return <Interpreters line={line} />;
    case "downloads": return <Downloads line={line} />;
    case "answer": return <Answer line={line} />;
    case "next": return <Next line={line} />;
    case "question": return <Question line={line} />;
    default: throw new Error(`no scene called ${line.scene}`);
  }
}

export const V1_1: React.FC<{ version: keyof typeof V1_1_VERSIONS }> = ({ version }) => {
  const { tl: TL, audio } = V1_1_VERSIONS[version];
  const DURATION = v1_1Duration(TL);
  return (
    <AbsoluteFill style={{ background: C.bg }}>
      {TL.lines.map((line, n) => {
        const from = n === 0 ? 0 : frames(line.start);
        const to = n === TL.lines.length - 1 ? DURATION : frames(TL.lines[n + 1].start);
        // a scene's own clock starts at its line's start (the first one at frame 0)
        const shifted = { ...line, start: from / FPS };
        return (
          <Sequence key={line.id} from={from} durationInFrames={to - from} name={`${line.id} ${line.scene}`}>
            <Backdrop glow={GLOW[line.scene]} />
            <Shot len={to - from} first={n === 0}>{scene({ ...shifted, words: line.words }, version)}</Shot>
            {n > 0 && <Sfx at={0} name="whoosh" volume={0.6} />}
          </Sequence>
        );
      })}
      <SeriesBar part="1.1" />
      <WordCaptions timeline={TL} />
      <Audio src={staticFile(audio)} />
      <Bed />
    </AbsoluteFill>
  );
};
