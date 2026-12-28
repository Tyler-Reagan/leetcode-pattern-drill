import java.util.ArrayDeque;
import java.util.Deque;


public int[] fn(int[] arr, int k) {
    Deque<Integer> window = new ArrayDeque<>();  // indices; their values decrease front to back, so the front is the max
    int[] ans = new int[arr.length - k + 1];

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!window.isEmpty() && arr[window.peekLast()] <= num) {  // >= for the window min
            window.pollLast();  // can't be the max while num is in the window
        }
        window.offerLast(i);

        if (window.peekFirst() <= i - k) {
            window.pollFirst();  // front index slid out of the window
        }

        if (i >= k - 1) {  // the first full window ends at index k - 1
            ans[i - k + 1] = arr[window.peekFirst()];
        }
    }

    return ans;
}
