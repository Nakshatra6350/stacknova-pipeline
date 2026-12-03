// Java Under the Hood 1.5, "Why is your Java service slow for its first minute?"
import React from "react";
import timeline from "../../../public/java/1.5-warm-up/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, C1, C2, Hook, Hot, Interpret, Next, Question, Round1, Speeches, Xint } from "./scenes";

const TL = timeline as Timeline;
export const v1_5Duration = shortDuration(TL);

export const V1_5: React.FC = () => (
  <JavaShort tl={TL} audio="java/1.5-warm-up/narration.wav" part="1.5"
             glow={{ hook: C.red, interpret: C.purple, speeches: C.purple, hot: C.red, round1: C.red, c1: C.amber, c2: C.green, xint: C.red,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, interpret: Interpret, speeches: Speeches, hot: Hot, round1: Round1, c1: C1, c2: C2, xint: Xint,
                       answer: Answer, next: Next, question: Question }} />
);
