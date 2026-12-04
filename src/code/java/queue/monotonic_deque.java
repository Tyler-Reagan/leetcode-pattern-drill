import java.util.ArrayDeque;
import java.util.Deque;


public int[] fn(int[] arr, int k) {
    Deque<Integer> dq = new ArrayDeque<>();
    int[] ans = new int[arr.length - k + 1];

    for (int i = 0; i < arr.length; i++) {
        // TODO: flip <= to >= for sliding window minimum
        while (!dq.isEmpty() && arr[dq.peekLast()] <= arr[i]) {
            dq.pollLast();
        }
        dq.offerLast(i);

        if (dq.peekFirst() <= i - k) {
            dq.pollFirst();
        }

        if (i >= k - 1) {
            ans[i - k + 1] = arr[dq.peekFirst()];
        }
    }

    return ans;
}
