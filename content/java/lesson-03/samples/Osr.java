// Java Under the Hood, Lesson 3 notes: main is called once, so only On-Stack Replacement can move
// its hot loop into compiled code. Run with java -XX:+PrintCompilation Osr and look for the line
// with % (an OSR compile) and @ (the bytecode index of the loop's back-edge target).
public class Osr {
    public static void main(String[] args) {
        long sum = 0;
        for (int i = 0; i < 1_000_000_000; i++) {
            sum += i % 7;
        }
        System.out.println(sum);
    }
}
