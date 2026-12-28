import java.util.ArrayList;
import java.util.List;
import java.util.Stack;


public List<Integer> fn(TreeNode root) {  // in-order: left subtree, node, right subtree
    Stack<TreeNode> stack = new Stack<>();
    TreeNode node = root;
    List<Integer> ans = new ArrayList<>();

    while (!stack.isEmpty() || node != null) {
        while (node != null) {  // go as far left as possible
            stack.push(node);
            node = node.left;
        }

        node = stack.pop();
        ans.add(node.val);  // TODO: visit node; a BST yields values in sorted order
        node = node.right;
    }

    return ans;
}
