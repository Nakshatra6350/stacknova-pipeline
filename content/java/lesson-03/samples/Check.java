// Java Under the Hood, Lesson 3 notes: every output in the notes that isn't from a video's samples.
// String switches (hashCode, then equals), fall-through, switch expressions with yield, a null
// switch, labeled break, a char loop that never ends, and the webhook platform's status switch and
// retry back-off.
import java.util.List;

public class Check {
    enum DeliveryOutcome { SUCCESS, RETRY, GIVE_UP }

    static DeliveryOutcome decide(int status) {
        if (status < 100 || status > 599) {
            throw new IllegalArgumentException(
                    "Invalid HTTP status: " + status);
        }
        return switch (status / 100) {
            case 2 -> DeliveryOutcome.SUCCESS;
            // 408 Timeout and 429 Too Many Requests: worth retrying
            case 4 -> (status == 408 || status == 429)
                    ? DeliveryOutcome.RETRY : DeliveryOutcome.GIVE_UP;
            case 5 -> DeliveryOutcome.RETRY;
            default -> DeliveryOutcome.GIVE_UP;
        };
    }

    static String method(String m) {
        switch (m) {
            case "GET": return "read";
            case "POST": return "create";
            default: return "other";
        }
    }

    static String kind(int day) {
        return switch (day) {
            case 1, 2, 3, 4, 5 -> "Weekday";
            case 6, 7 -> {
                String s = "Week" + "end";
                yield s;
            }
            default -> throw new IllegalArgumentException("Bad day: " + day);
        };
    }

    static int backOffSeconds(int attempt) {
        if (attempt <= 0) {
            throw new IllegalArgumentException(
                    "attempt must be >= 1, got: " + attempt);
        }
        if (attempt >= 7) return 60;      // checked BEFORE shifting
        return 1 << (attempt - 1);
    }

    static void printSchedule(int maxAttempts) {
        int totalWaited = 0;
        for (int attempt = 1; attempt <= maxAttempts; attempt++) {
            int wait = backOffSeconds(attempt);
            if (totalWaited + wait > 300) {
                System.out.println("Stopping before attempt " + attempt + ": total would be "
                        + (totalWaited + wait) + "s, over the 300s limit");
                break;
            }
            totalWaited += wait;
            System.out.println("Attempt " + attempt + ": wait " + wait + "s, total waited " + totalWaited + "s");
        }
    }

    public static void main(String[] args) {
        System.out.println("\"Aa\".hashCode() = " + "Aa".hashCode() + ", \"BB\".hashCode() = " + "BB".hashCode());
        System.out.println("GET -> " + method("GET") + ", PUT -> " + method("PUT"));
        try {
            String m = null;
            method(m);
        } catch (NullPointerException e) {
            System.out.println("switch on null: " + e);
        }

        switch (1) {
            case 1: System.out.println("A");
            case 2: System.out.println("B"); break;
            default: System.out.println("C");
        }
        System.out.println("kind(3) = " + kind(3) + ", kind(7) = " + kind(7));
        try {
            kind(9);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }

        int[][] grid = {{1, 2, 3}, {4, 5, 6}, {7, 8, 9}};
        int checked = 0;
        outer:
        for (int[] row : grid) {
            for (int v : row) {
                checked++;
                if (v == 5) break outer;
            }
        }
        System.out.println("break outer after " + checked + " cells");

        int tries = 0;
        do {
            tries++;
        } while (false);
        System.out.println("do-while (false) ran " + tries + " time");

        System.out.println("Math.min(1 << (33 - 1), 60) = " + Math.min(1 << (33 - 1), 60));
        System.out.println("backOffSeconds(33) = " + backOffSeconds(33));
        printSchedule(10);
        for (String s : List.of("a")) { }

        int rounds = 0;
        for (char c = 0; c < 70000; c++) {
            if (++rounds == 70000) {
                System.out.println("char loop, round 70000: c = " + (int) c + ", still going");
                break;
            }
        }
        for (int status : new int[] {200, 302, 404, 408, 429, 503}) {
            System.out.print(status + " " + decide(status) + "  ");
        }
        System.out.println();
        try {
            decide(99);
        } catch (IllegalArgumentException e) {
            System.out.println(e.getMessage());
        }
    }
}
