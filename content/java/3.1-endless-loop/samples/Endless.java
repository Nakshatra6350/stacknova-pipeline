// Java Under the Hood 3.1: why for (byte b = 0; b < 200; b++) never ends. A byte tops out at 127,
// and b++ casts back to byte (javap -c shows i2b), so b wraps to -128 and stays below 200 forever.
// The loop is stopped after 300 rounds so the program ends.
public class Endless {
    public static void main(String[] args) {
        int rounds = 0;
        for (byte b = 0; b < 200; b++) {
            rounds++;
            if (rounds >= 126 && rounds <= 131) {
                System.out.println("round " + rounds + ": b = " + b);
            }
            if (rounds == 300) {
                System.out.println("round 300: b = " + b + ", still going");
                break;
            }
        }
    }
}
