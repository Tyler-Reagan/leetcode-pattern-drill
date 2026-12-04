public TreeNode fn(TreeNode root, int target) {
    TreeNode curr = root;

    while (curr != null) {
        if (target < curr.val) {
            curr = curr.left;
        } else if (target > curr.val) {
            curr = curr.right;
        } else {
            // TODO: found match (or split point for LCA)
            return curr;
        }
    }

    return null;
}
