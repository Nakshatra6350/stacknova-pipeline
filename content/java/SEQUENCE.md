# Java Under the Hood: the sequence

The owner's plan of 2 December 2026: teach **Java, then SQL, then Spring Boot**, then use cases and
projects. The Java lessons come from the owner's notes, "Java Deep Dive: Complete Revision Notes"
(https://claude.ai/artifact/C1RLTrbCkedkGKprE4Y6eB), lessons 1 to 15, then 16 (Maven and JUnit).

## Rules the owner set

- **Length:** a lesson takes at most 5 videos, and each video carries one idea.
- **Format:** short only, 45–75 s and 9:16. The same video goes out as the Instagram Reel and the YouTube Short.
- **Look:** analogies, examples, diagrams and animation, plus real Java code run on **JDK 17**.
- **Hook:** a master hook in the first 3 seconds, on screen from frame 1, with motion from frame 1. The notes' hooks are optional.
- **Ending:** every video ends on a question for the comments. The lesson's keyword goes in the caption and the pinned comment.
- **Free guide:** one free PDF per lesson (8–12 pages, from the lesson's notes). The owner sends it by hand to anyone who follows and comments the keyword.
- **Audience:** students and developers preparing for interviews, in English. Analogies use everyday things that work anywhere.
- **Posting:** one video a day at 7:30 PM IST.
- **Webhook platform:** github.com/Nakshatra6350/webhook-platform appears as real code from Lesson 7 on.
- **Approval:** the owner approves the pilot (1.1) before the rest are made.

## Lesson 1: How Java runs (keyword JVM)

| Part | Hook | The one idea | Analogy |
|---|---|---|---|
| 1.1 | "Java is NOT platform independent." (or B: "Interview question: is the JVM platform independent?") | Bytecode is portable because every system has its own JVM; CAFEBABE | A book printed in one language (C) vs one text read by a local interpreter (Java) |
| 1.2 | "Interview question: what does a for loop compile to? Not a loop." (cover: "Your for loop doesn't exist.") | The JVM is a stack machine: no loops, no registers, only jumps and an operand stack (javap -c); variables are numbered slots; a while loop compiles to the same bytes | A stack of plates on a counter |
| 1.3 | "Can you replace java.lang.String with your own?" | Class loading: parent delegation, lazy loading, the verifier trusts nothing, UnsupportedClassVersionError | An office where every request goes to the senior clerk first |
| 1.4 | "Primitives live on the stack. Half wrong." | Where variables live: stack frames per thread, objects and fields on the shared heap, StackOverflowError | A personal notepad vs the office's shared whiteboard |
| 1.5 | "Why is your Java service slow for its first minute?" | Interpreter, C1, C2, warm-up; answers 1.1's question (compiled AND interpreted) | The interpreter who memorises the speeches they repeat |
