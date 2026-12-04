// Java Under the Hood 2.1: a byte's bit patterns in two's complement, the same adder for negatives,
// and what b++ does to a byte that is already 127.
public class Bytes {
    static String bits(byte b) {
        String s = String.format("%8s", Integer.toBinaryString(b & 0xFF)).replace(' ', '0');
        return s.substring(0, 4) + " " + s.substring(4);
    }

    public static void main(String[] args) {
        for (int v : new int[] {127, 5, 1, 0, -1, -5, -128}) {
            System.out.printf("%5d  %s%n", v, bits((byte) v));
        }
        byte five = 5, minusFive = -5;
        System.out.println("5 + (-5) = " + (byte) (five + minusFive) + "  " + bits((byte) (five + minusFive)));
        System.out.println("byte range: " + Byte.MIN_VALUE + " to " + Byte.MAX_VALUE);
        byte b = 127;
        b++;
        System.out.println("byte b = 127; b++;  b = " + b);
    }
}
