public TreeNode fn(TreeNode root, int target) {
    TreeNode curr = root;

    while (curr != null) {
        if (target < curr.val) {
            curr = curr.left;
        } else if (target > curr.val) {
            curr = curr.right;
        } else {
            return curr;
        }
    }

    return null;
}
