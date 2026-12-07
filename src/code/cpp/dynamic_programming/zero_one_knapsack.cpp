#include <algorithm>
#include <vector>

using namespace std;

// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -INF
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        max(a, b)
//
// C++ ints overflow where Python's -inf + value stays -inf, so EXTEND is skipped
// whenever best[x - size] is still NOTHING (-INF + value would overflow).


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            if (best[x - size] != NOTHING) {  // guard: don't extend NOTHING (see above)
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
