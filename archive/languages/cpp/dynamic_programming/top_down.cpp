#include <algorithm>
#include <unordered_map>
#include <vector>

using namespace std;


int best(int i, vector<int>& arr, unordered_map<int, int>& memo) {  // best(i) = answer for arr[:i], the first i elements
    if (i == 0) {
        return EMPTY;  // answer for no elements
    }

    if (memo.count(i)) {
        return memo[i];
    }

    int ans = RECURRENCE;  // from best(i - 1, ...), best(i - 2, ...), ... or best(j, ...) for j < i
    memo[i] = ans;
    return ans;
}

int fn(vector<int>& arr) {
    unordered_map<int, int> memo;
    return best(arr.size(), arr, memo);
}
