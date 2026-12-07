// Java Under the Hood, Lesson 3 notes: while (true) and for (;;) compile to the same bytecode, and a
// for-each over a List compiles to an Iterator (javap -c Same).
import java.util.List;

public class Same {
    static void a() { while (true) { tick(); } }
    static void b() { for (;;) { tick(); } }
    static void each(List<String> list) { for (String s : list) { use(s); } }
    static void tick() { }
    static void use(String s) { }
}
