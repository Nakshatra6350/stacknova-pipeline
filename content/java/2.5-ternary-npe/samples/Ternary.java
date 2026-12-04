// Java Under the Hood 2.5: a ternary that throws NullPointerException with no method call in sight.
// Compile with javac -g so the message names the variable ("cached"); without -g it says "<local1>".
public class Ternary {
    public static void main(String[] args) {
        Integer cached = null;
        boolean flag = true;
        Integer result = flag ? cached : 0;
        System.out.println(result);
    }
}
