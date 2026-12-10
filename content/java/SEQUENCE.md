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

## Lesson 3: Control flow (keyword FLOW)

Notes PDF: `content/java/lesson-03/pack.yaml`. 3.1 to 3.3 were made on 7 Dec 2026, 3.4 and 3.5 on 10 Dec. Switch
expressions (arrows, yield) are in the PDF only. One correction to the owner's notes: "the common path needs no jump" holds only for an if without an
else. The real reason javac flips the test is layout: the body comes right after the test, so the jump that skips it
must test the opposite (and an if/else still jumps once on either path: the true path's goto skips the else).

| Part | Hook | The one idea | Analogy |
|---|---|---|---|
| 3.1 | "Interview question: why does this loop never end? It only counts a byte to 200." | for (byte b = 0; b < 200; b++): a byte stops at 127, so b < 200 is always true; b++ hides a cast (iadd, i2b), so 127 wraps to -128; javac doesn't warn; decimals too: d != 1.0 stepping by 0.1 walks past 1.0, and d < 1.0 runs 11 times; count with an int | A clock: an hour past 12 is 1, never 13 |
| 3.2 | "Interview question: you write if (x > 5). Why does the bytecode test x <= 5?" | Bytecode has no if, only jumps (conditional and goto); javac puts the body right after the test, so the jump tests the opposite (if_icmple) and true falls through; == 0 → ifne, == null → ifnonnull; if (done = true) stores, then tests | A recipe card read top to bottom whose only trick is "skip to step 4" |
| 3.3 | "Interview question: can adding one case change how your switch runs? Yes, and javap shows it." | Cases 1 to 10 → tableswitch (one jump target per value); add case 1000000 → lookupswitch (sorted keys, binary search, 11 cases ≤ 4 looks); 1, 2, 3, 5 is still a table (slot 4 → default); javac's rule: size + 3 × time; a few comparisons, not a speed trick | Numbered mailboxes (go straight to box 7) vs a dictionary (open the middle) |
| 3.4 | "Interview question: these two Strings have the same hash code. So how does a String switch tell them apart?" | Bytecode only switches on ints, so javac switches on hashCode() ("Aa" and "BB": 65 × 31 + 97 = 66 × 31 + 66 = 2112), confirms with equals, then switches on the case number; both cases share the 2112 slot with two equals checks; null throws at hashCode() | Mail sorted by postcode, then the name read |
| 3.5 | "Interview question: main runs exactly once. So how does the loop inside it ever become machine code?" | On-Stack Replacement: the JVM counts back-edges, compiles a version that starts at the loop, and moves the running frame's locals into it; PrintCompilation shows % at @ 9 (the loop's test), tier 3 then 4; with -XX:-UseOnStackReplacement the loop takes about 30 s instead of 2 | A relay team handing over the baton without stopping |

3.5 ends on Lesson 4's opener: "why you can't write a swap method in Java" (pass-by-value, from the owner's Lesson 4 notes).
