// Java Under the Hood 1.4, "Primitives live on the stack. Half wrong."
import React from "react";
import timeline from "../../../public/java/1.4-half-wrong/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Field, Hook, Local, Next, NotepadScene, Overflow, Question, Race, Rule } from "./scenes";

const TL = timeline as Timeline;
export const v1_4Duration = shortDuration(TL);

export const V1_4: React.FC = () => (
  <JavaShort tl={TL} audio="java/1.4-half-wrong/narration.wav" part="1.4"
             glow={{ hook: C.red, local: C.green, field: C.amber, rule: C.purple, notepad: C.blue, race: C.red, overflow: C.red,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, local: Local, field: Field, rule: Rule, notepad: NotepadScene, race: Race, overflow: Overflow,
                       answer: Answer, next: Next, question: Question }} />
);
