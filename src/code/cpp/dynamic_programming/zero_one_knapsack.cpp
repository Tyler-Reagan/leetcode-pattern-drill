#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& weights, vector<int>& values, int capacity) {
    vector<int> dp(capacity + 1, 0);

    for (int i = 0; i < (int)weights.size(); i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity backward so each item is used at most once
        for (int c = capacity; c >= w; c--) {
            // TODO: transition (max value, |= for subset sum, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }

    return dp[capacity];
}
