#include <unordered_map>
#include <vector>

using namespace std;


int atMost(vector<int>& arr, int limit) {
    if (limit < 0) return 0;
    unordered_map<int, int> counts;
    int left = 0;
    int ans = 0;

    for (int right = 0; right < (int)arr.size(); right++) {
        // TODO: add arr[right] to window state
        counts[arr[right]]++;

        while (WINDOW_EXCEEDS_LIMIT) {
            // TODO: remove arr[left] from window state
            if (--counts[arr[left]] == 0) {
                counts.erase(arr[left]);
            }
            left++;
        }

        ans += right - left + 1;
    }

    return ans;
}

int fn(vector<int>& arr, int k) {
    return atMost(arr, k) - atMost(arr, k - 1);
}
