// Java Under the Hood 2.5, "Why does this ternary throw a NullPointerException?"
import React from "react";
import timeline from "../../../public/java/2.5-ternary-npe/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, BoxScene, Cache, Fix, Hook, Javap, Message, Next, Question, Shelf, Type } from "./scenes";

const TL = timeline as Timeline;
export const v2_5Duration = shortDuration(TL);

export const V2_5: React.FC = () => (
  <JavaShort tl={TL} audio="java/2.5-ternary-npe/narration.wav" part="2.5"
             glow={{ hook: C.red, message: C.red, type: C.amber, box: C.purple, javap: C.yellow, fix: C.green, cache: C.amber, shelf: C.blue,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, message: Message, type: Type, box: BoxScene, javap: Javap, fix: Fix, cache: Cache, shelf: Shelf,
                       answer: Answer, next: Next, question: Question }} />
);
