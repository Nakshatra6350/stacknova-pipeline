// Java Under the Hood, Lesson 2: b = b + 1 doesn't compile; b += 1 does (a hidden cast).
public class Promote {
    public static void main(String[] args) {
        byte b = 10;
        b = b + 1;
        System.out.println(b);
    }
}
