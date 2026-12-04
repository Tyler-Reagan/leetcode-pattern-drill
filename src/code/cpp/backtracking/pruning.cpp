#include <vector>

using namespace std;


void backtrack(
    vector<int>& curr, STATE& state, vector<int>& candidates, vector<vector<int>>& ans
) {
    if (BASE_CASE) {
        ans.push_back(curr);
        return;
    }

    for (int choice : candidates) {
        if (!isValid(choice, state)) {
            continue;
        }

        // TODO: update state
        curr.push_back(choice);
        backtrack(curr, state, candidates, ans);
        // TODO: undo state
        curr.pop_back();
    }
}
