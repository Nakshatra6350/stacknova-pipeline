// Java Under the Hood 3.4: "Aa" and "BB" have the same hash code. String.hashCode() is
// s[0]*31^(n-1) + ... + s[n-1], so 'A' * 31 + 'a' = 65 * 31 + 97 = 2112, and 'B' * 31 + 'B' = 66 * 31 + 66 = 2112.
// The quick test: "Ab" and "BC" collide too (2113).
public class Hashes {
    public static void main(String[] args) {
        for (String s : new String[] {"Aa", "BB", "Ab", "BC", "GET", "POST"}) {
            System.out.println("\"" + s + "\".hashCode() = " + s.hashCode());
        }
        System.out.println("'A' = " + (int) 'A' + ", 'a' = " + (int) 'a' + ", 'B' = " + (int) 'B');
        System.out.println("65 * 31 + 97 = " + (65 * 31 + 97) + ", 66 * 31 + 66 = " + (66 * 31 + 66));
    }
}
