import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    int n = nums.length;
    List<List<Integer>> ans = new ArrayList<>();

    for (int mask = 0; mask < (1 << n); mask++) {  // each of the 2^n masks is one subset
        List<Integer> subset = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (((mask >> i) & 1) == 1) {  // bit i set: nums[i] is in
                subset.add(nums[i]);
            }
        }
        ans.add(subset);
    }

    return ans;
}
