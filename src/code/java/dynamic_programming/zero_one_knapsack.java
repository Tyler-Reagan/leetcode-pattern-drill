public int fn(int[] weights, int[] values, int capacity) {
    int[] dp = new int[capacity + 1];

    for (int i = 0; i < weights.length; i++) {
        int w = weights[i];
        int v = values[i];
        // iterate capacity backward so each item is used at most once
        for (int c = capacity; c >= w; c--) {
            // TODO: transition (max value, |= for subset sum, or += for count)
            dp[c] = Math.max(dp[c], dp[c - w] + v);
        }
    }

    return dp[capacity];
}
