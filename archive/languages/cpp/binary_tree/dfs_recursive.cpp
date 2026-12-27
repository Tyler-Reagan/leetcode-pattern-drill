using namespace std;


int dfs(TreeNode* node) {  // add parameters for values passed down, e.g. dfs(node, max_so_far)
    if (node == nullptr) {
        return EMPTY;  // answer for an empty subtree
    }

    int left = dfs(node->left);
    int right = dfs(node->right);

    return COMBINE;  // this subtree's answer from node->val, left and right
}

int fn(TreeNode* root) {
    return dfs(root);
}
