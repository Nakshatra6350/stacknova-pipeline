// Java Under the Hood 2.2, "What's Integer.MAX_VALUE + 1?"
import React from "react";
import timeline from "../../../public/java/2.2-overflow/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Fix, Hook, Next, Question, Search, Trap, Video, Wheel, Wrap } from "./scenes";

const TL = timeline as Timeline;
export const v2_2Duration = shortDuration(TL);

export const V2_2: React.FC = () => (
  <JavaShort tl={TL} audio="java/2.2-overflow/narration.wav" part="2.2"
             glow={{ hook: C.yellow, wrap: C.red, video: C.pink, wheel: C.purple, search: C.red, fix: C.green, trap: C.amber, answer: C.amber,
                     next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, wrap: Wrap, video: Video, wheel: Wheel, search: Search, fix: Fix, trap: Trap, answer: Answer,
                       next: Next, question: Question }} />
);
