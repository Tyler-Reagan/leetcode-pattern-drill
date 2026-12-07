#include <vector>

using namespace std;


void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == k; for subsets, record every path and skip the return
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);  // choose
        backtrack(i + 1, nums, path, ans);  // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
        path.pop_back();  // un-choose
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;  // choices made so far

    backtrack(0, nums, path, ans);
    return ans;
}
