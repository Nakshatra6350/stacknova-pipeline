// Java Under the Hood 3.2: javac writes the if body right after the test, so the jump that skips it
// tests the opposite condition. javap -c Flip shows if_icmple for x > 5, ifne for x == 0 and
// ifnonnull for s == null.
public class Flip {
    static String size(int x) {
        String label;
        if (x > 5) {
            label = "big";
        } else {
            label = "small";
        }
        return label;
    }

    static boolean isZero(int x) {
        if (x == 0) {
            return true;
        }
        return false;
    }

    static int length(String s) {
        if (s == null) {
            return 0;
        }
        return s.length();
    }

    public static void main(String[] args) {
        System.out.println(size(9) + " " + size(2) + " " + isZero(0) + " " + length(null));
    }
}
