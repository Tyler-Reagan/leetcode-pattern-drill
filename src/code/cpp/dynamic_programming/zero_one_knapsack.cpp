#include <algorithm>
#include <vector>

using namespace std;

// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -INF
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        max(a, b)


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
