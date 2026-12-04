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
| 1.3 | "Interview question: can you replace Java's String class with your own? I tried." | Class loading: javac refuses, a String first on the class path is ignored (prints 5, not 42), parent delegation to the bootstrap loader (String's loader is null), "Prohibited package name" for our own loader | An office where every request goes to the senior clerk first |
| 1.4 | "Interview question: where do primitives live? \"On the stack\" is half wrong." | Where variables live: locals in the stack frame, fields inside their object on the heap; two threads (locals exactly 1,000,000, the shared field short of 2,000,000); StackOverflowError at about 25,000 calls | A personal notepad vs the office's shared whiteboard |
| 1.5 | "Interview question: why is a Java service slow for its first minute? Because your code isn't machine code yet." | Interpreter, C1, C2, warm-up, measured (30.1, 7.4, 1.9 us per call; -Xint never faster); answers 1.1's question (compiled AND interpreted); teases Lesson 2 | The interpreter who memorises the speeches they repeat |

## Lesson 2: Data types and operators (keyword TYPES)

Notes PDF: `content/java/lesson-02/pack.yaml` (13 pages). One correction to the owner's notes: 19.99 * 3 == 59.97
is true on JDK 17, so the money examples are (int) (4.35 * 100) = 434 and ten times 0.10 = 0.9999999999999999.

| Part | Hook | The one idea | Analogy |
|---|---|---|---|
| 2.1 | "Interview question: why does a byte go down to -128, but only up to 127?" | Two's complement: "one bit is the sign" would give two zeros; 256 patterns, zero takes a non-negative one; one adder for negatives | A car's odometer rolled back from 00000 to 99999 |
| 2.2 | "Interview question: what's Integer.MAX_VALUE + 1? An error? No." | Overflow wraps silently; Gangnam Style passed 2,147,483,647 views (YouTube was already 64-bit); the JDK's binary search bug ((low + high) / 2 = -397483648) and its fix; 1000 * 1000 * 1000 * 10 overflows before it's a long; Math.addExact | 2.1's wheel, one step past the top |
| 2.3 | "Interview question: byte b = 10; b = b + 1; Why doesn't that compile?" | Numeric promotion to int (one-byte opcodes: iadd, no byte add); += hides a cast (javap -c shows i2b); c += 300 is 54 | A café with only large cups |
| 2.4 | "Interview question: why isn't 0.1 + 0.2 = 0.3? In every language." | 0.1 repeats in binary and a double rounds it (new BigDecimal(0.1)); money breaks ((int) (4.35 * 100) = 434); BigDecimal from a String, or long cents | One third in decimal, 0.333 forever |
| 2.5 | "Interview question: why does this line throw a NullPointerException? There's no method call in it." | A ternary has one type: Integer + int → int, so cached.intValue() (javap shows it) throws on null; fix with Integer.valueOf; the -128..127 cache | A box around a value: null is no box |

## Lesson 3: Control flow (not planned yet)

2.5 ends on Lesson 3's first question: "This loop over a byte never ends" (for (byte b = 0; b < 200; b++)). The
notes' other hooks: "Java has no if statement at the bytecode level" (if_icmple, reversed), "Adding one case can change how
your switch runs" (tableswitch vs lookupswitch), "\"Aa\" and \"BB\" have the same hash code" (String switch) and "How do you
compile a loop that's already running?" (OSR).
