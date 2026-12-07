public int fn(TreeNode root) {
    return dfs(root);
}

// add parameters for values passed down, e.g. dfs(node, maxSoFar)
private int dfs(TreeNode node) {
    if (node == null) {
        return EMPTY;  // answer for an empty subtree
    }

    int left = dfs(node.left);
    int right = dfs(node.right);

    return COMBINE;  // this subtree's answer from node.val, left and right
}
