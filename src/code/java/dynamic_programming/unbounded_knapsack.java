import java.util.Arrays;


// Slot          Fewest items   Count ways   Max value
// NOTHING       INF            0            -INF
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   min(a, b)      a + b        max(a, b)

public int fn(int[] sizes, int goal) {
    final int INF = Integer.MAX_VALUE;
    int[] best = new int[goal + 1];  // best[x] = answer for a total of exactly x
    Arrays.fill(best, NOTHING);
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {  // items outer: counts combinations, not orderings
        for (int x = size; x <= goal; x++) {  // forward: best[x - size] may already use this item, so it can repeat
            // NOTHING can be INF / -INF: skip unreachable totals so EXTEND can't overflow (Python's inf + 1 stays inf)
            if (best[x - size] != INF && best[x - size] != -INF) {
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
