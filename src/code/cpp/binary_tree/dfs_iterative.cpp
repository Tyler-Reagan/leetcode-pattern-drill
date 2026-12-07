#include <stack>
#include <vector>

using namespace std;


vector<int> fn(TreeNode* root) {  // in-order: left subtree, node, right subtree
    stack<TreeNode*> stk;
    TreeNode* node = root;
    vector<int> ans;

    while (!stk.empty() || node != nullptr) {
        while (node != nullptr) {  // go as far left as possible
            stk.push(node);
            node = node->left;
        }

        node = stk.top();
        stk.pop();
        ans.push_back(node->val);  // TODO: visit node; a BST yields values in sorted order
        node = node->right;
    }

    return ans;
}
