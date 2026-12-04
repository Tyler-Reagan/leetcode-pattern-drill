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
            // TODO: handle complement match (e.g. return {seen[complement], i})
            ans += counts[complement];
        }

        // TODO: record x in seen / counts
        seen[x] = i;
        counts[x]++;
    }

    return ans;
}
