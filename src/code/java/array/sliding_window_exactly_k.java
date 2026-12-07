import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    return countAtMost(arr, k) - countAtMost(arr, k - 1);  // exactly k = at most k minus at most k - 1
}

// subarrays whose window stays within limit
private int countAtMost(int[] arr, int limit) {
    if (limit < 0) return 0;

    Map<Integer, Integer> counts = new HashMap<>();
    int left = 0;
    int total = 0;

    for (int right = 0; right < arr.length; right++) {
        counts.merge(arr[right], 1, Integer::sum);

        while (OVER_LIMIT) {  // e.g. counts.size() > limit
            counts.merge(arr[left], -1, Integer::sum);
            if (counts.get(arr[left]) == 0) {
                counts.remove(arr[left]);
            }
            left++;
        }

        total += right - left + 1;  // every valid window that ends at right
    }

    return total;
}
