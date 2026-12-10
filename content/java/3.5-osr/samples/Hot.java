// Java Under the Hood 3.5: main runs once, so its loop can only become machine code through
// On-Stack Replacement. Run java -XX:+PrintCompilation Hot to see the % (OSR) compiles at @ 4, the
// loop's test, and java -XX:-UseOnStackReplacement Hot to see the same loop stay interpreted.
public class Hot {
    public static void main(String[] args) {
        long start = System.nanoTime();
        long sum = 0;
        for (int i = 0; i < 1_000_000_000; i++) {
            sum += i % 7;
        }
        long ms = (System.nanoTime() - start) / 1_000_000;
        System.out.println("sum = " + sum + " in " + ms + " ms");
    }
}
