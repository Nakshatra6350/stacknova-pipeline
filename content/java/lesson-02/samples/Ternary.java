// Java Under the Hood, Lesson 2: a ternary that throws NullPointerException with no method call in sight.
public class Ternary {
    public static void main(String[] args) {
        Integer cached = null;
        boolean flag = true;
        Integer result = flag ? cached : 0;
        System.out.println(result);
    }
}
