#include <algorithm>
#include <string>
#include <vector>

using namespace std;


int fn(const string& s1, const string& s2) {
    int m = s1.size();
    int n = s2.size();
    vector<vector<int>> dp(m + 1, vector<int>(n + 1, 0));

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1[i - 1] == s2[j - 1]) {
                // TODO: match transition
                dp[i][j] = dp[i - 1][j - 1] + 1;
            } else {
                // TODO: mismatch transition (LCS max or edit distance min)
                dp[i][j] = max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
    }

    return dp[m][n];
}
