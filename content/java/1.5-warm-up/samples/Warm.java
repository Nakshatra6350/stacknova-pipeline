// Java Under the Hood 1.5: the same method, timed in rounds of 100 calls. The first rounds run in the
// interpreter; the JIT compiles the method while the program runs (C1, then C2), and the time per
// call drops. Run it plain, with -Xint (interpreter only), and with -XX:+PrintCompilation.
public class Warm {
    static long work(int n) {
        long h = 0;
        for (int i = 0; i < n; i++) {
            h = h * 31 + (i ^ (h >>> 7));
        }
        return h;
    }

    public static void main(String[] args) {
        long sink = 0;
        for (int round = 1; round <= 12; round++) {
            long start = System.nanoTime();
            for (int k = 0; k < 100; k++) {
                sink += work(1_000);
            }
            System.out.printf("round %2d: %5.1f us per call%n", round, (System.nanoTime() - start) / 1e3 / 100);
        }
        System.out.println(sink == 42 ? "" : "done");
    }
}
