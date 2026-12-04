import java.math.BigDecimal;

// Java Under the Hood, Lesson 2: money in a double, and the same sums with BigDecimal and with cents in a long.
public class Money {
    public static void main(String[] args) {
        System.out.println("19.99 * 3 == 59.97      " + (19.99 * 3 == 59.97));
        System.out.println("1.10 * 3                " + 1.10 * 3);
        System.out.println("(int) (4.35 * 100)      " + (int) (4.35 * 100));
        System.out.println("4.35 * 100              " + 4.35 * 100);
        double total = 0;
        StringBuilder running = new StringBuilder();
        for (int n = 0; n < 10; n++) {
            total += 0.10;
            running.append(total).append(n < 9 ? ", " : "");
        }
        System.out.println("running total           " + running);
        System.out.println("ten times 0.10          " + total);
        System.out.println("ten times 0.10 == 1.0   " + (total == 1.0));
        BigDecimal sum = BigDecimal.ZERO;
        for (int n = 0; n < 10; n++) {
            sum = sum.add(new BigDecimal("0.10"));
        }
        System.out.println("BigDecimal, ten times   " + sum);
        long cents = 0;
        for (int n = 0; n < 10; n++) {
            cents += 10;
        }
        System.out.println("long cents, ten times   " + cents);
    }
}
