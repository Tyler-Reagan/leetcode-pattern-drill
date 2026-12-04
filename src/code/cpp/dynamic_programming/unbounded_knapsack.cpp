#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& weights, vector<int>& values, int target) {
    vector<int> dp(target + 1, 0);

    for (int i = 0; i < (int)weights.size(); i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity forward so each item can be reused
        for (int c = w; c <= target; c++) {
            // TODO: transition (max value, min coins, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }

    return dp[target];
}
