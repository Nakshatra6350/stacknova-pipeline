// Java Under the Hood 1.3, "Can you replace java.lang.String with your own?"
import React from "react";
import timeline from "../../../public/java/1.3-replace-string/timeline.json";
import { C } from "../../theme";
import { Timeline } from "../../timeline";
import { JavaShort, shortDuration } from "../Short";
import { Answer, Chain, Classpath, Define, Hook, Javac, Next, Office, Proof, Question } from "./scenes";

const TL = timeline as Timeline;
export const v1_3Duration = shortDuration(TL);

export const V1_3: React.FC = () => (
  <JavaShort tl={TL} audio="java/1.3-replace-string/narration.wav" part="1.3"
             glow={{ hook: C.red, javac: C.red, classpath: C.green, office: C.purple, chain: C.gold, proof: C.yellow, define: C.red,
                     answer: C.amber, next: C.pink, question: C.yellow }}
             scenes={{ hook: Hook, javac: Javac, classpath: Classpath, office: Office, chain: Chain, proof: Proof, define: Define,
                       answer: Answer, next: Next, question: Question }} />
);
