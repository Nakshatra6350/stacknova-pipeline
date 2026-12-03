// Java Under the Hood 1.4: two threads add 1 a million times each, to a local int (on each
// thread's own stack) and to an int field of one shared object (on the heap).
public class Race {
    static class Counter {
        int count;
    }

    public static void main(String[] args) throws InterruptedException {
        Counter shared = new Counter();
        Runnable work = () -> {
            int mine = 0;
            for (int i = 0; i < 1_000_000; i++) {
                mine++;
                shared.count++;
            }
            System.out.println(Thread.currentThread().getName() + " local: " + mine);
        };
        Thread a = new Thread(work, "A");
        Thread b = new Thread(work, "B");
        a.start();
        b.start();
        a.join();
        b.join();
        System.out.println("shared field: " + shared.count);
    }
}
