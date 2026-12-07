import java.util.Arrays;


// Slot          Can reach   Count ways   Max value
// NOTHING       false (0)   0            -INF
// EMPTY         true (1)    1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a or b      a + b        max(a, b)
// (best is int[]: for "can reach" store 0 / 1 and use max(a, b) as "or")

public int fn(int[] sizes, int goal) {
    final int INF = Integer.MAX_VALUE;
    int[] best = new int[goal + 1];  // best[x] = answer for a total of exactly x
    Arrays.fill(best, NOTHING);
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            // NOTHING can be INF / -INF: skip unreachable totals so EXTEND can't overflow (Python's -inf + value stays -inf)
            if (best[x - size] != INF && best[x - size] != -INF) {
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
