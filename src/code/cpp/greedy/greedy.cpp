#include <algorithm>
#include <vector>

using namespace std;


bool fn(vector<int>& arr) {
    int best = 0;

    for (int i = 0; i < (int)arr.size(); i++) {
        if (i > best) {
            // TODO: unreachable or invariant broken, fail or reset
            return false;
        }

        // TODO: take locally best move
        best = max(best, i + arr[i]);
    }

    return true;
}
