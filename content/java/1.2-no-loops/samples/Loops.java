// Java Under the Hood 1.2: the same sum written as a for loop and as a while loop.
// javac 17 gives both methods the same bytecode (javap -c Loops).
public class Loops {
    static int withFor() {
        int sum = 0;
        for (int i = 0; i < 3; i++) {
            sum += i;
        }
        return sum;
    }

    static int withWhile() {
        int sum = 0;
        int i = 0;
        while (i < 3) {
            sum += i;
            i++;
        }
        return sum;
    }

    public static void main(String[] args) {
        System.out.println(withFor() + " " + withWhile());
    }
}
