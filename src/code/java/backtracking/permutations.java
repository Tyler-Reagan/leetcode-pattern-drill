import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    boolean[] used = new boolean[nums.length];  // used[i]: nums[i] is already in path

    backtrack(nums, used, new ArrayList<>(), ans);
    return ans;
}

private void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> ans) {
    if (path.size() == nums.length) {
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int i = 0; i < nums.length; i++) {  // any unused item can go next, so always loop from 0
        if (used[i]) {
            continue;
        }
        used[i] = true;
        path.add(nums[i]);
        backtrack(nums, used, path, ans);
        path.remove(path.size() - 1);
        used[i] = false;
    }
}
