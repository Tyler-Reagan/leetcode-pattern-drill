#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    if (arr.empty()) {
        return 0;
    }

    vector<int> best(arr.size(), 1);  // best[i] = longest valid subsequence ending at arr[i]

    for (int i = 0; i < (int)arr.size(); i++) {
        for (int j = 0; j < i; j++) {
            if (CAN_FOLLOW) {  // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1);
            }
        }
    }

    return *max_element(best.begin(), best.end());
}
