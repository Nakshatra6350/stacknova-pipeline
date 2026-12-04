import java.math.BigDecimal;

// Java Under the Hood 2.4: 0.1 + 0.2, what the double called 0.1 really holds, its bits, and why
// 0.5 + 0.25 == 0.75 is exact (halves and quarters have short binary forms).
public class Decimals {
    public static void main(String[] args) {
        System.out.println("0.1 + 0.2          = " + (0.1 + 0.2));
        System.out.println("0.1 + 0.2 == 0.3   = " + (0.1 + 0.2 == 0.3));
        System.out.println("new BigDecimal(0.1) = " + new BigDecimal(0.1));
        String bits = Long.toBinaryString(Double.doubleToLongBits(0.1));
        System.out.println("0.1's fraction bits = " + bits.substring(bits.length() - 52));
        System.out.println("0.5 + 0.25 == 0.75 = " + (0.5 + 0.25 == 0.75));
    }
}
