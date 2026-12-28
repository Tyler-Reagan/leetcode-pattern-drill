#include <queue>
#include <vector>

using namespace std;


vector<vector<int>> fn(TreeNode* root) {
    if (root == nullptr) {
        return {};
    }

    queue<TreeNode*> que;
    que.push(root);
    vector<vector<int>> ans;

    while (!que.empty()) {
        vector<int> level;
        int level_size = que.size();  // the queue holds exactly one level right now

        for (int i = 0; i < level_size; i++) {
            TreeNode* node = que.front();
            que.pop();
            level.push_back(node->val);
            if (node->left != nullptr) {
                que.push(node->left);
            }
            if (node->right != nullptr) {
                que.push(node->right);
            }
        }

        ans.push_back(level);  // TODO: or whatever each level contributes
    }

    return ans;
}
