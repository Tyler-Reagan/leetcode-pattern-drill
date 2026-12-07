import java.util.ArrayList;
import java.util.List;


public int fn(int[][] intervals) {
    List<int[]> events = new ArrayList<>();
    for (int[] interval : intervals) {
        events.add(new int[]{interval[0], 1});  // one more active; use a weight, e.g. passengers, if each counts for more
        events.add(new int[]{interval[1], -1});  // one fewer active; use end + 1 when ends are inclusive
    }

    // at equal times -1 comes first: an end frees its slot for a start at the same time
    events.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    int active = 0;
    int best = 0;

    for (int[] event : events) {
        active += event[1];
        best = Math.max(best, active);
    }

    return best;  // most active at once
}
