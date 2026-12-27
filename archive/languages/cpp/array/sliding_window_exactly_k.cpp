#include <unordered_map>
#include <vector>

using namespace std;


int count_at_most(vector<int>& arr, int limit) {  // subarrays whose window stays within limit
    if (limit < 0) return 0;

    unordered_map<int, int> counts;
    int left = 0;
    int total = 0;

    for (int right = 0; right < (int)arr.size(); right++) {
        counts[arr[right]]++;

        while (OVER_LIMIT) {  // e.g. (int)counts.size() > limit
            counts[arr[left]]--;
            if (counts[arr[left]] == 0) {
                counts.erase(arr[left]);
            }
            left++;
        }

        total += right - left + 1;  // every valid window that ends at right
    }

    return total;
}

int fn(vector<int>& arr, int k) {
    return count_at_most(arr, k) - count_at_most(arr, k - 1);  // exactly k = at most k minus at most k - 1
}
