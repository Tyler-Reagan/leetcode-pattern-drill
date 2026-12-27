#include <algorithm>
#include <vector>

using namespace std;


void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) {
    ans.push_back(path);  // subsets: every path is an answer

    for (int i = start; i < (int)nums.size(); i++) {
        if (i > start && nums[i] == nums[i - 1]) {
            continue;  // this value was already tried at this level
        }
        path.push_back(nums[i]);
        backtrack(i + 1, nums, path, ans);
        path.pop_back();
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    sort(nums.begin(), nums.end());  // equal values sit next to each other
    vector<vector<int>> ans;
    vector<int> path;

    backtrack(0, nums, path, ans);
    return ans;  // permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] && !used[i - 1]
}
