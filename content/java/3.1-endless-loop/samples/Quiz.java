// Java Under the Hood 3.1, the quick test: b <= 127 is true for every byte, so this never ends either.
public class Quiz {
    public static void main(String[] args) {
        int rounds = 0;
        for (byte b = 0; b <= 127; b++) {
            if (++rounds == 1000) {
                System.out.println("round 1000: b = " + b + ", still going");
                break;
            }
        }
        int ends = 0;
        for (byte b = 0; b < 100; b++) {
            ends++;
        }
        System.out.println("b < 100 ran " + ends + " times");
    }
}
