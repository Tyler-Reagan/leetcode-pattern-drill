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
            // TODO: handle complement match (e.g. return new int[]{seen.get(complement), i})
            ans += counts.get(complement);
        }

        // TODO: record x in seen / counts
        seen.put(x, i);
        counts.merge(x, 1, Integer::sum);
    }

    return ans;
}
