import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int target) {
    Map<Integer, Integer> counts = new HashMap<>();
    Map<Integer, Integer> seen = new HashMap<>();
    int ans = 0;

    for (int i = 0; i < arr.length; i++) {
        int x = arr[i];
        int complement = target - x;
        if (seen.containsKey(complement)) {
            ans += counts.get(complement);
        }

        seen.put(x, i);
        counts.merge(x, 1, Integer::sum);
    }

    return ans;
}
