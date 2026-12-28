import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    Map<Integer, Integer> prefixCounts = new HashMap<>();  // prefix sum -> how many times seen
    prefixCounts.put(0, 1);  // the empty prefix
    int prefix = 0;
    int ans = 0;

    for (int num : arr) {
        prefix += num;  // TODO: or whatever running value the problem uses
        ans += prefixCounts.getOrDefault(prefix - k, 0);  // subarrays ending here that sum to k
        prefixCounts.merge(prefix, 1, Integer::sum);
    }

    return ans;
}
