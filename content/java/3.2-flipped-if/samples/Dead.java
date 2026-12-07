// Java Under the Hood 3.2, the quick test: if (false) compiles, and javac leaves the body out of the
// class file. while (false) { x++; } does not compile (Unreachable.java).
public class Dead {
    static final boolean DEBUG = false;

    public static void main(String[] args) {
        int x = 0;
        if (false) {
            x++;
        }
        if (DEBUG) {
            System.out.println("debug");
        }
        System.out.println(x);
    }
}
