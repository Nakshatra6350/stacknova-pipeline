// Java Under the Hood 2.4, "Why isn't 0.1 + 0.2 equal to 0.3?"
import React from "react";
import timeline from "../../../public/java/2.4-floating-point/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Binary, Cents, Dimes, Exact, Fix, Hook, Next, Output, Question, Third } from "./scenes";

const TL = timeline as Timeline;
export const v2_4Duration = shortDuration(TL);

export const V2_4: React.FC = () => (
  <JavaShort tl={TL} audio="java/2.4-floating-point/narration.wav" part="2.4"
             glow={{ hook: C.red, output: C.red, third: C.purple, binary: C.yellow, exact: C.red, cents: C.amber, dimes: C.red, fix: C.green,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, output: Output, third: Third, binary: Binary, exact: Exact, cents: Cents, dimes: Dimes, fix: Fix,
                       answer: Answer, next: Next, question: Question }} />
);
