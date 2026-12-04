#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& weights, vector<int>& values, int target) {
    vector<int> dp(target + 1, 0);

    for (int i = 0; i < (int)weights.size(); i++) {
        int w = weights[i];
        int v = values[i];
        // forward loop allows reuse
        for (int c = w; c <= target; c++) {
            dp[c] = max(dp[c], dp[c - w] + v);
        }
    }

    return dp[target];
}
