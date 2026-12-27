import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;


public List<List<Integer>> fn(TreeNode root) {
    if (root == null) {
        return new ArrayList<>();
    }

    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);
    List<List<Integer>> ans = new ArrayList<>();

    while (!queue.isEmpty()) {
        List<Integer> level = new ArrayList<>();
        int levelSize = queue.size();  // the queue holds exactly one level right now

        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.remove();
            level.add(node.val);
            if (node.left != null) {
                queue.add(node.left);
            }
            if (node.right != null) {
                queue.add(node.right);
            }
        }

        ans.add(level);  // TODO: or whatever each level contributes
    }

    return ans;
}
