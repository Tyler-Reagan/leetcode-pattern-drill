#include <vector>

using namespace std;


void backtrack(int n, vector<int>& path, vector<vector<int>>& ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == n
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int choice : CHOICES) {  // e.g. 0..n-1
        if (!IS_VALID(choice)) {  // prune: this branch can't lead to an answer
            continue;
        }

        path.push_back(choice);  // TODO: also mark choice in any lookup sets
        backtrack(n, path, ans);
        path.pop_back();  // TODO: and unmark it
    }
}

vector<vector<int>> fn(int n) {
    vector<vector<int>> ans;
    vector<int> path;  // choices made so far

    backtrack(n, path, ans);
    return ans;
}
