import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    return atMost(arr, k) - atMost(arr, k - 1);
}

private int atMost(int[] arr, int limit) {
    if (limit < 0) return 0;
    Map<Integer, Integer> counts = new HashMap<>();
    int left = 0;
    int ans = 0;

    for (int right = 0; right < arr.length; right++) {
        // TODO: add arr[right] to window state
        counts.merge(arr[right], 1, Integer::sum);

        while (WINDOW_EXCEEDS_LIMIT) {
            // TODO: remove arr[left] from window state
            int next = counts.get(arr[left]) - 1;
            if (next == 0) counts.remove(arr[left]);
            else counts.put(arr[left], next);
            left++;
        }

        ans += right - left + 1;
    }

    return ans;
}
