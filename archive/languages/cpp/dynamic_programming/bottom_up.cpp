#include <vector>
#include <algorithm>

using namespace std;


int fn(vector<int>& arr) {
    int n = arr.size();
    vector<int> best(n + 1, 0);  // best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY;  // answer for no elements

    for (int i = 1; i <= n; i++) {  // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE;  // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n];
}
