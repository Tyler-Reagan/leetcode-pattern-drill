import java.util.Arrays;


public int fn(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));  // by end: finishing first leaves the most room
    int kept = 0;
    long lastEnd = Long.MIN_VALUE;

    for (int[] interval : intervals) {
        if (interval[0] >= lastEnd) {  // no overlap with the last kept one; use > when touching counts as overlap
            kept++;
            lastEnd = interval[1];
        }
    }

    return intervals.length - kept;  // fewest removals; return kept for arrows or the longest chain
}
