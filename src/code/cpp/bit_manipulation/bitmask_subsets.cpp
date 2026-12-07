#include <vector>

using namespace std;


vector<vector<int>> fn(vector<int>& nums) {
    int n = nums.size();
    vector<vector<int>> ans;

    for (int mask = 0; mask < (1 << n); mask++) {  // each of the 2^n masks is one subset
        vector<int> subset;
        for (int i = 0; i < n; i++) {
            if ((mask >> i) & 1) {  // bit i set: nums[i] is in
                subset.push_back(nums[i]);
            }
        }
        ans.push_back(subset);
    }

    return ans;
}
