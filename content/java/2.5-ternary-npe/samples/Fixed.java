// Java Under the Hood 2.5: the same ternary with both sides Integer: no unboxing, no NPE.
public class Fixed {
    public static void main(String[] args) {
        Integer cached = null;
        boolean flag = true;
        Integer result = flag ? cached : Integer.valueOf(0);
        System.out.println(result);
    }
}
