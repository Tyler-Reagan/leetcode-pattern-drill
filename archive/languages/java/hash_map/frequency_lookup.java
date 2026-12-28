import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int target) {
    Map<Integer, Integer> counts = new HashMap<>();  // value -> occurrences so far
    int ans = 0;

    for (int num : arr) {
        ans += counts.getOrDefault(target - num, 0);  // pairs with an earlier value that sum to target
        counts.merge(num, 1, Integer::sum);
    }

    return ans;
}
