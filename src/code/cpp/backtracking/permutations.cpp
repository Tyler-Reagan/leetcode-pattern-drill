#include <vector>

using namespace std;


void backtrack(vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& ans) {
    if (path.size() == nums.size()) {
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int i = 0; i < (int)nums.size(); i++) {  // any unused item can go next, so always loop from 0
        if (used[i]) {
            continue;
        }
        used[i] = true;
        path.push_back(nums[i]);
        backtrack(nums, used, path, ans);
        path.pop_back();
        used[i] = false;
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;
    vector<bool> used(nums.size(), false);  // used[i]: nums[i] is already in path

    backtrack(nums, used, path, ans);
    return ans;
}
