// Java Under the Hood 2.1, "Why does a byte go down to -128, but only up to 127?"
import React from "react";
import timeline from "../../../public/java/2.1-byte-range/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Adder, Answer, Binary, Hook, Next, Odometer, Question, Wheel, Wrong } from "./scenes";

const TL = timeline as Timeline;
export const v2_1Duration = shortDuration(TL);

export const V2_1: React.FC = () => (
  <JavaShort tl={TL} audio="java/2.1-byte-range/narration.wav" part="2.1"
             glow={{ hook: C.yellow, wrong: C.red, odometer: C.purple, binary: C.red, wheel: C.green, adder: C.yellow, answer: C.amber,
                     next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, wrong: Wrong, odometer: Odometer, binary: Binary, wheel: Wheel, adder: Adder, answer: Answer,
                       next: Next, question: Question }} />
);
