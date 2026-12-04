// Java Under the Hood 2.3, "Why doesn't b = b + 1 compile?"
import React from "react";
import timeline from "../../../public/java/2.3-promotion/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Compound, Cups, Danger, ErrorScene, Hook, Next, Promote, Question, Why } from "./scenes";

const TL = timeline as Timeline;
export const v2_3Duration = shortDuration(TL);

export const V2_3: React.FC = () => (
  <JavaShort tl={TL} audio="java/2.3-promotion/narration.wav" part="2.3"
             glow={{ hook: C.red, error: C.red, promote: C.yellow, why: C.blue, cups: C.amber, compound: C.green, danger: C.red,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, error: ErrorScene, promote: Promote, why: Why, cups: Cups, compound: Compound, danger: Danger,
                       answer: Answer, next: Next, question: Question }} />
);
