private int best;  // the best path can bend through any node, so it lives outside the recursion

public int fn(TreeNode root) {
    best = 0;
    dfs(root);
    return best;
}

private int dfs(TreeNode node) {  // returns the best single branch going down from node
    if (node == null) {
        return 0;
    }

    int left = dfs(node.left);
    int right = dfs(node.right);
    best = Math.max(best, left + right);  // the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

    return 1 + Math.max(left, right);  // only one branch can continue up to the parent
}
