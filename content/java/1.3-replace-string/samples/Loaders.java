// Java Under the Hood 1.3: which class loader loaded each class, and the chain of parents above
// the one that loaded our own class. The video shows the lines above the last one (the quiz answer).
public class Loaders {
    public static void main(String[] args) throws Exception {
        System.out.println("String  -> " + String.class.getClassLoader());
        System.out.println("Loaders -> " + Loaders.class.getClassLoader());

        ClassLoader loader = Loaders.class.getClassLoader();
        while (loader != null) {
            System.out.println("  parent of " + loader.getName() + ": " + loader.getParent());
            loader = loader.getParent();
        }
        System.out.println("Driver  -> " + Class.forName("java.sql.Driver").getClassLoader());
    }
}
