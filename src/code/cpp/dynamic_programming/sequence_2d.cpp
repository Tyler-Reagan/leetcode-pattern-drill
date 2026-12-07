#include <algorithm>
#include <string>
#include <vector>

using namespace std;


int fn(const string& s1, const string& s2) {
    int m = s1.size();
    int n = s2.size();
    vector<vector<int>> best(m + 1, vector<int>(n + 1, 0));  // best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1[i - 1] == s2[j - 1]) {  // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1;
            } else {
                best[i][j] = max(best[i - 1][j], best[i][j - 1]);
            }
        }
    }

    return best[m][n];
}
