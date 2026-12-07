#include <algorithm>
#include <vector>

using namespace std;

// Slot          Fewest items   Count ways   Max value
// NOTHING       INF            0            -INF
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   min(a, b)      a + b        max(a, b)
//
// C++ ints overflow where Python's inf + 1 stays inf, so EXTEND is skipped
// whenever best[x - size] is still NOTHING (INF + 1 or -INF + value would overflow).


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {  // items outer: counts combinations, not orderings
        for (int x = size; x <= goal; x++) {  // forward: best[x - size] may already use this item, so it can repeat
            if (best[x - size] != NOTHING) {  // guard: don't extend NOTHING (see above)
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
