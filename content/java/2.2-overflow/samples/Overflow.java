// Java Under the Hood 2.2: an int past its maximum wraps around without a word, the binary search
// midpoint bug and its fixes, a long that overflows before it's a long, and Math.addExact.
public class Overflow {
    public static void main(String[] args) {
        int views = Integer.MAX_VALUE;
        System.out.println("views     = " + views);
        System.out.println("views + 1 = " + (views + 1));

        int low = 1_500_000_000, high = 2_000_000_000; // indexes in a huge array
        System.out.println("(low + high) / 2       = " + (low + high) / 2);
        System.out.println("low + (high - low) / 2 = " + (low + (high - low) / 2));
        System.out.println("(low + high) >>> 1     = " + ((low + high) >>> 1));

        long x = 1000 * 1000 * 1000 * 10;
        System.out.println("long x = 1000 * 1000 * 1000 * 10;  x = " + x);
        System.out.println("1000L * 1000 * 1000 * 10           = " + 1000L * 1000 * 1000 * 10);
        System.out.println("Math.abs(Integer.MIN_VALUE)        = " + Math.abs(Integer.MIN_VALUE));
        System.out.println(Math.addExact(views, 1));
    }
}
