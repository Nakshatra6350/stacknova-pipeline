// Java Under the Hood 3.4, "These two Strings have the same hash code. So how does a String switch tell them apart?"
import React from "react";
import timeline from "../../../public/java/3.4-string-switch/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Collide, Hook, Ints, Javap, MathScene, Next, Npe, Postcode, Question, Second } from "./scenes";

const TL = timeline as Timeline;
export const v3_4Duration = shortDuration(TL);

export const V3_4: React.FC = () => (
  <JavaShort tl={TL} audio="java/3.4-string-switch/narration.wav" part="3.4"
             glow={{ hook: C.amber, ints: C.purple, math: C.amber, postcode: C.purple, javap: C.green, collide: C.amber, second: C.blue,
                     npe: C.red, answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, ints: Ints, math: MathScene, postcode: Postcode, javap: Javap, collide: Collide, second: Second,
                       npe: Npe, answer: Answer, next: Next, question: Question }} />
);
