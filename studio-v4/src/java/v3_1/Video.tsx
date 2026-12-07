// Java Under the Hood 3.1, "Why does this loop never end?"
import React from "react";
import timeline from "../../../public/java/3.1-endless-loop/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Clock, Double, Fix, Hook, Javap, Next, Question, Range, Run, Steps } from "./scenes";

const TL = timeline as Timeline;
export const v3_1Duration = shortDuration(TL);

export const V3_1: React.FC = () => (
  <JavaShort tl={TL} audio="java/3.1-endless-loop/narration.wav" part="3.1"
             glow={{ hook: C.red, run: C.red, range: C.green, javap: C.yellow, clock: C.purple, double: C.blue, steps: C.red, fix: C.green,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, run: Run, range: Range, javap: Javap, clock: Clock, double: Double, steps: Steps, fix: Fix,
                       answer: Answer, next: Next, question: Question }} />
);
