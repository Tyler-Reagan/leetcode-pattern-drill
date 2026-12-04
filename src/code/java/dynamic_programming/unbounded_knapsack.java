public int fn(int[] weights, int[] values, int target) {
    int[] dp = new int[target + 1];

    for (int i = 0; i < weights.length; i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity forward so each item can be reused
        for (int c = w; c <= target; c++) {
            // TODO: transition (max value, min coins, or += for count)
            dp[c] = Math.max(dp[c], dp[c - w] + v);
        }
    }

    return dp[target];
}
