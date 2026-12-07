// Java Under the Hood 3.3: one extra case changes the switch instruction. javap -c Days shows a
// tableswitch for cases 1 to 10, a lookupswitch once case 1000000 is added, a tableswitch with a
// default slot for 1, 2, 3, 5, and the quick test's answers for 1, 3, 5, 7 and 10, 20, 30, 40.
public class Days {
    static String dense(int day) {
        switch (day) {
            case 1: return "one";
            case 2: return "two";
            case 3: return "three";
            case 4: return "four";
            case 5: return "five";
            case 6: return "six";
            case 7: return "seven";
            case 8: return "eight";
            case 9: return "nine";
            case 10: return "ten";
            default: return "other";
        }
    }

    static String sparse(int day) {
        switch (day) {
            case 1: return "one";
            case 2: return "two";
            case 3: return "three";
            case 4: return "four";
            case 5: return "five";
            case 6: return "six";
            case 7: return "seven";
            case 8: return "eight";
            case 9: return "nine";
            case 10: return "ten";
            case 1000000: return "a million";
            default: return "other";
        }
    }

    static String gap(int n) {
        switch (n) {
            case 1: return "one";
            case 2: return "two";
            case 3: return "three";
            case 5: return "five";
            default: return "other";
        }
    }

    static String odd(int n) {
        switch (n) {
            case 1: return "one";
            case 3: return "three";
            case 5: return "five";
            case 7: return "seven";
            default: return "other";
        }
    }

    static String tens(int n) {
        switch (n) {
            case 10: return "ten";
            case 20: return "twenty";
            case 30: return "thirty";
            case 40: return "forty";
            default: return "other";
        }
    }

    public static void main(String[] args) {
        System.out.println(dense(7) + " " + sparse(1000000) + " " + gap(4) + " " + odd(3) + " " + tens(30));
    }
}
