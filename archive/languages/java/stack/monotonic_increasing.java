import java.util.Arrays;
import java.util.Stack;


public int[] fn(int[] arr) {
    Stack<Integer> stack = new Stack<>();  // indices; their values increase from bottom to top
    int[] ans = new int[arr.length];  // ans[i] = next smaller value after arr[i], or -1
    Arrays.fill(ans, -1);

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!stack.isEmpty() && arr[stack.peek()] > num) {
            ans[stack.pop()] = num;  // TODO: num is the first smaller value after the popped index
        }
        stack.push(i);
    }

    return ans;
}
