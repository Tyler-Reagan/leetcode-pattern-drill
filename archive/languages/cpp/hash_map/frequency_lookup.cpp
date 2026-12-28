#include <unordered_map>
#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    unordered_map<int, int> counts;  // value -> occurrences so far
    int ans = 0;

    for (int num : arr) {
        auto it = counts.find(target - num);
        if (it != counts.end()) {
            ans += it->second;  // pairs with an earlier value that sum to target
        }
        counts[num]++;
    }

    return ans;
}
