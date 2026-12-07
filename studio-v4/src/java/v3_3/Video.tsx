// Java Under the Hood 3.3, "Can adding one case change how your switch runs?"
import React from "react";
import timeline from "../../../public/java/3.3-switch-jump/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Cost, Dense, Gap, Hook, Lookup, Mailboxes, Million, Next, Question, Rule } from "./scenes";

const TL = timeline as Timeline;
export const v3_3Duration = shortDuration(TL);

export const V3_3: React.FC = () => (
  <JavaShort tl={TL} audio="java/3.3-switch-jump/narration.wav" part="3.3"
             glow={{ hook: C.amber, dense: C.blue, mailboxes: C.purple, million: C.red, lookup: C.amber, gap: C.blue, rule: C.purple,
                     cost: C.green, answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, dense: Dense, mailboxes: Mailboxes, million: Million, lookup: Lookup, gap: Gap, rule: Rule,
                       cost: Cost, answer: Answer, next: Next, question: Question }} />
);
