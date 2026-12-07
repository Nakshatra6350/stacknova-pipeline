// Java Under the Hood 3.2: if (done = true) compiles and is always true. javap -c shows a store,
// then a test of the value just stored. With an int it would not compile.
public class Assign {
    public static void main(String[] args) {
        boolean done = false;
        if (done = true) {
            System.out.println("yes");
        }
    }
}
