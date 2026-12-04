import java.math.BigDecimal;

// Java Under the Hood, Lesson 2: every expression the notes quote, with what JDK 17 really prints.
public class Check {
    static void show(String expr, Object value) {
        System.out.printf("%-40s %s%n", expr, value);
    }

    public static void main(String[] args) {
        show("Byte.MIN_VALUE, Byte.MAX_VALUE", Byte.MIN_VALUE + ", " + Byte.MAX_VALUE);
        show("toBinaryString(5 & 0xFF)", Integer.toBinaryString(5 & 0xFF));
        show("toBinaryString(-5 & 0xFF)", Integer.toBinaryString(-5 & 0xFF));
        show("toBinaryString(-128 & 0xFF)", Integer.toBinaryString(-128 & 0xFF));
        show("(byte) (5 + -5) bits", Integer.toBinaryString((byte) (5 + -5) & 0xFF));
        show("Integer.MAX_VALUE + 1", Integer.MAX_VALUE + 1);
        show("Math.abs(Integer.MIN_VALUE)", Math.abs(Integer.MIN_VALUE));
        show("1000 * 1000 * 1000 * 10 (long)", (long) (1000 * 1000 * 1000 * 10));
        show("1000L * 1000 * 1000 * 10", 1000L * 1000 * 1000 * 10);
        long big = Integer.MAX_VALUE + 1;
        show("long big = Integer.MAX_VALUE + 1", big);
        try {
            Math.addExact(Integer.MAX_VALUE, 1);
        } catch (ArithmeticException e) {
            show("Math.addExact(MAX, 1)", e);
        }
        show("(float) 16_777_217", (float) 16_777_217);
        show("(float) 123_456_789L as long", (long) (float) 123_456_789L);
        show("(byte) 200", (byte) 200);
        show("(byte) 300", (byte) 300);
        show("(byte) 130", (byte) 130);
        show("(int) (char) -1", (int) (char) -1);
        show("(int) 3.99", (int) 3.99);
        show("(int) -3.99", (int) -3.99);
        show("(int) 3.0e10", (int) 3.0e10);
        show("(int) Double.NaN", (int) Double.NaN);
        show("7 / 2, -7 / 2", 7 / 2 + ", " + -7 / 2);
        show("-7 % 2, 7 % -2, -9 % 4", -7 % 2 + ", " + 7 % -2 + ", " + -9 % 4);
        show("-3 % 2 == 1", -3 % 2 == 1);
        show("1.0 / 0, -1.0 / 0, 0.0 / 0", 1.0 / 0 + ", " + -1.0 / 0 + ", " + 0.0 / 0);
        try {
            show("1 / 0", 1 / zero());
        } catch (ArithmeticException e) {
            show("1 / 0", e);
        }
        show("Double.NaN == Double.NaN", Double.NaN == Double.NaN);
        show("0.1 + 0.2", 0.1 + 0.2);
        show("0.1 + 0.2 == 0.3", 0.1 + 0.2 == 0.3);
        show("new BigDecimal(0.1)", new BigDecimal(0.1));
        show("new BigDecimal(19.99)", new BigDecimal(19.99));
        show("19.99 * 3", 19.99 * 3);
        show("new BigDecimal(\"19.99\") * 3", new BigDecimal("19.99").multiply(BigDecimal.valueOf(3)));
        show("BigDecimal 2.0 equals 2.00", new BigDecimal("2.0").equals(new BigDecimal("2.00")));
        show("BigDecimal 2.0 compareTo 2.00", new BigDecimal("2.0").compareTo(new BigDecimal("2.00")));
        show("0.1f == 0.1", 0.1f == 0.1);
        int i = 5;
        i = i++;
        show("int i = 5; i = i++;", i);
        show("6 & 3, 6 | 3, 6 ^ 3, ~0", (6 & 3) + ", " + (6 | 3) + ", " + (6 ^ 3) + ", " + ~0);
        show("1 << 4, -8 >> 1, -8 >>> 1", (1 << 4) + ", " + (-8 >> 1) + ", " + (-8 >>> 1));
        show("1 << 32, 1L << 32, 1 << 33", (1 << 32) + ", " + (1L << 32) + ", " + (1 << 33));
        show("1L << 63, 1L << 64", (1L << 63) + ", " + (1L << 64));
        show("-16 >> 2, -16 >>> 28", (-16 >> 2) + ", " + (-16 >>> 28));
        show("toBinaryString(-1)", Integer.toBinaryString(-1));
        show("MIN == -MIN", Integer.MIN_VALUE == -Integer.MIN_VALUE);
        show("1.0 / 0 == POSITIVE_INFINITY", 1.0 / 0 == Double.POSITIVE_INFINITY);
        show("(int) 'A' + 1, (char) ('A' + 1)", ((int) 'A' + 1) + ", " + (char) ('A' + 1));
        show("5 / 2 * 2.0, 5 / 2.0 * 2", (5 / 2 * 2.0) + ", " + (5 / 2.0 * 2));
        short s = 10;
        s *= 1000;
        show("short s = 10; s *= 1000;", s);
        byte b = 10;
        b += 300;
        show("byte b = 10; b += 300;", b);
        Integer a1 = 127, b1 = 127, a2 = 128, b2 = 128;
        show("Integer 127 == 127", a1 == b1);
        show("Integer 128 == 128", a2 == b2);
        show("Integer 128 equals 128", a2.equals(b2));
        Long id = 127L;
        show("Long 127L equals(127)", id.equals(127));
        show("\"\uD83D\uDE00\".length() (an emoji)", "\uD83D\uDE00".length());
        show("Character.MAX_VALUE as int", (int) Character.MAX_VALUE);
    }

    static int zero() {
        return 0;
    }
}
