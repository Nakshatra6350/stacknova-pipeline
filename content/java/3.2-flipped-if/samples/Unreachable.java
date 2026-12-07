// Java Under the Hood 3.2, the quick test's answer. This file does NOT compile, on purpose:
//   Unreachable.java:8: error: unreachable statement
// A while (false) body can never run, and JLS 14.22 makes that an error. if (false) is allowed on
// purpose, for flags like if (DEBUG) (see Dead.java).
public class Unreachable {
    public static void main(String[] args) {
        int x = 0;
        while (false) { x++; }
    }
}
