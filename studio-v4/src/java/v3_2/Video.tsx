// Java Under the Hood 3.2, "You write if (x > 5). Why does the bytecode test x <= 5?"
import React from "react";
import timeline from "../../../public/java/3.2-flipped-if/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Flips, Flour, Hook, Javap, Jumps, Next, Question, RecipeScene, Trap } from "./scenes";

const TL = timeline as Timeline;
export const v3_2Duration = shortDuration(TL);

export const V3_2: React.FC = () => (
  <JavaShort tl={TL} audio="java/3.2-flipped-if/narration.wav" part="3.2"
             glow={{ hook: C.amber, jumps: C.blue, recipe: C.purple, flour: C.green, javap: C.amber, flips: C.amber, trap: C.red,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, jumps: Jumps, recipe: RecipeScene, flour: Flour, javap: Javap, flips: Flips, trap: Trap,
                       answer: Answer, next: Next, question: Question }} />
);
