// Java Under the Hood 2.3: b += 1 compiles because += casts back to byte (javap -c shows i2b);
// b += 300 wraps silently; and 'A' + 1 is an int.
public class Compound {
    public static void main(String[] args) {
        byte b = 10;
        b += 1;
        System.out.println("b += 1    -> " + b);
        byte c = 10;
        c += 300;
        System.out.println("c += 300  -> " + c);
        System.out.println('A' + 1);
    }
}
