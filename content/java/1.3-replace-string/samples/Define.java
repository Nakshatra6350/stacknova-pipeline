import java.nio.file.Files;
import java.nio.file.Path;

// Java Under the Hood 1.3: a class loader of our own tries to define a class in java.lang.
public class Define extends ClassLoader {
    public static void main(String[] args) throws Exception {
        byte[] bytes = Files.readAllBytes(Path.of(args[0]));
        new Define().defineClass("java.lang.Hack", bytes, 0, bytes.length);
    }
}
