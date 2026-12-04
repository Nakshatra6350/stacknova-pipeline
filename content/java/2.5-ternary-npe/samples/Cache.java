// Java Under the Hood 2.5: Integer.valueOf reuses boxes from -128 to 127, so == works there and
// nowhere else; and equals checks the type too.
public class Cache {
    public static void main(String[] args) {
        Integer a = 127, b = 127;
        Integer c = 128, d = 128;
        System.out.println("127 == 127: " + (a == b));
        System.out.println("128 == 128: " + (c == d));
        System.out.println("128 equals 128: " + c.equals(d));
        Long id = 127L;
        System.out.println("Long 127L equals(127): " + id.equals(127));
    }
}
