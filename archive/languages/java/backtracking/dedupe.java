import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    Arrays.sort(nums);  // equal values sit next to each other
    List<List<Integer>> ans = new ArrayList<>();

    backtrack(0, nums, new ArrayList<>(), ans);
    return ans;  // permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] && !used[i - 1]
}

private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> ans) {
    ans.add(new ArrayList<>(path));  // subsets: every path is an answer

    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) {
            continue;  // this value was already tried at this level
        }
        path.add(nums[i]);
        backtrack(i + 1, nums, path, ans);
        path.remove(path.size() - 1);
    }
}
