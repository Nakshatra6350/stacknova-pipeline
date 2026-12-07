// Java Under the Hood 3.1: a double loop that steps past 1.0. Ten additions of 0.1 give
// 0.9999999999999999, so d != 1.0 never turns false, and even d < 1.0 runs eleven times.
public class Steps {
    public static void main(String[] args) {
        int rounds = 0;
        for (double d = 0.0; d != 1.0; d += 0.1) {
            rounds++;
            if (rounds >= 9 && rounds <= 13) {
                System.out.println("round " + rounds + ": d = " + d);
            }
            if (rounds == 1000) {
                System.out.println("round 1000: d = " + d + ", still going");
                break;
            }
        }
        int lessThan = 0;
        for (double d = 0.0; d < 1.0; d += 0.1) {
            lessThan++;
        }
        System.out.println("d < 1.0 ran " + lessThan + " times");
        int fixed = 0;
        for (int i = 0; i < 10; i++) {
            double d = i / 10.0;
            fixed++;
        }
        System.out.println("int counter ran " + fixed + " times");
    }
}
