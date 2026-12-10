// Java Under the Hood 3.5, the quick test: a loop of 10 rounds never reaches the back-edge threshold
// (tens of thousands of jumps back), so java -XX:+PrintCompilation TenRounds shows no OSR compile of main.
public class TenRounds {
    public static void main(String[] args) {
        long sum = 0;
        for (int i = 0; i < 10; i++) {
            sum += i % 7;
        }
        System.out.println("sum = " + sum);
    }
}
