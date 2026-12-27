import java.util.HashMap;
import java.util.Map;


Map<Integer, Integer> memo = new HashMap<>();

public int fn(int[] arr) {
    memo.clear();
    return best(arr.length, arr);
}

// best(i) = answer for arr[0..i-1], the first i elements
public int best(int i, int[] arr) {
    if (i == 0) {
        return EMPTY;  // answer for no elements
    }

    if (memo.containsKey(i)) {
        return memo.get(i);
    }

    int ans = RECURRENCE;  // from best(i - 1, arr), best(i - 2, arr), ... or best(j, arr) for j < i
    memo.put(i, ans);
    return ans;
}
