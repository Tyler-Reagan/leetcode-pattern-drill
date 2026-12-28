#include <vector>
#include <algorithm>

using namespace std;


int kadane(vector<int>& arr) {
    int best_ending_here = arr[0];
    int best = arr[0];

    for (int i = 1; i < (int)arr.size(); i++) {
        best_ending_here = max(best_ending_here + arr[i], arr[i]);  // extend the run, or start over at arr[i]
        best = max(best, best_ending_here);
    }

    return best;
}
