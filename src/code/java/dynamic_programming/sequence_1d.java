import java.util.Arrays;


public int fn(int[] arr) {
    int n = arr.length;
    if (n == 0) return 0;

    int[] dp = new int[n];
    Arrays.fill(dp, 1);
    int ans = 1;

    for (int i = 0; i < n; i++) {
        for (int j = 0; j < i; j++) {
            if (CONDITION(arr[j], arr[i])) {
                // TODO: transition extending subsequence ending at j
                dp[i] = Math.max(dp[i], dp[j] + 1);
            }
        }
        ans = Math.max(ans, dp[i]);
    }

    return ans;
}
