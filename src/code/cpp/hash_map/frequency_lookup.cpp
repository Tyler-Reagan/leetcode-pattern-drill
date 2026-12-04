#include <unordered_map>
#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    unordered_map<int, int> counts;
    unordered_map<int, int> seen;
    int ans = 0;

    for (int i = 0; i < (int)arr.size(); i++) {
        int x = arr[i];
        int complement = target - x;
        if (seen.count(complement)) {
            ans += counts[complement];
        }

        seen[x] = i;
        counts[x]++;
    }

    return ans;
}
