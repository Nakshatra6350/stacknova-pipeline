// Java Under the Hood 3.5, "main runs exactly once. So how does the loop inside it ever become machine code?"
import React from "react";
import timeline from "../../../public/java/3.5-osr/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Count, Handoff, Hook, Next, Normal, Problem, Proof, Question, Relay, Slow } from "./scenes";

const TL = timeline as Timeline;
export const v3_5Duration = shortDuration(TL);

export const V3_5: React.FC = () => (
  <JavaShort tl={TL} audio="java/3.5-osr/narration.wav" part="3.5"
             glow={{ hook: C.blue, normal: C.green, problem: C.red, relay: C.purple, count: C.amber, handoff: C.green, proof: C.yellow,
                     slow: C.red, answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, normal: Normal, problem: Problem, relay: Relay, count: Count, handoff: Handoff, proof: Proof,
                       slow: Slow, answer: Answer, next: Next, question: Question }} />
);
