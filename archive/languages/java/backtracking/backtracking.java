import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> path = new ArrayList<>();  // choices made so far

    backtrack(0, nums, path, ans);
    return ans;
}

private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == k; for subsets, record every path and skip the return
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);  // choose
        backtrack(i + 1, nums, path, ans);  // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
        path.remove(path.size() - 1);  // un-choose
    }
}
