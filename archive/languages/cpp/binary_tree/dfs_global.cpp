#include <algorithm>

using namespace std;


// returns the best single branch going down from node
int dfs(TreeNode* node, int& best) {
    if (node == nullptr) {
        return 0;
    }

    int left = dfs(node->left, best);
    int right = dfs(node->right, best);
    best = max(best, left + right);  // the path that bends here; max path sum: node->val + max(left, 0) + max(right, 0)

    return 1 + max(left, right);  // only one branch can continue up to the parent
}

int fn(TreeNode* root) {
    int best = 0;  // the best path can bend through any node, so it lives outside the recursion
    dfs(root, best);
    return best;
}
