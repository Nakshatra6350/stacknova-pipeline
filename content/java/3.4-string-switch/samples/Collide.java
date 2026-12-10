// Java Under the Hood 3.4: a switch on two Strings with the same hash code. javap -c Collide shows
// one lookupswitch key (2112) whose block calls equals twice, then a second switch on the case number.
public class Collide {
    static String pick(String s) {
        switch (s) {
            case "Aa": return "first";
            case "BB": return "second";
            default: return "neither";
        }
    }

    public static void main(String[] args) {
        System.out.println(pick("Aa") + " " + pick("BB") + " " + pick("Ab"));
        String missing = null;
        System.out.println(pick(missing));
    }
}
