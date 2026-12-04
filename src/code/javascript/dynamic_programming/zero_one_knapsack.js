const fn = (weights, values, capacity) => {
    const dp = new Array(capacity + 1).fill(0)

    for (let i = 0; i < weights.length; i++) {
        const w = weights[i]
        const v = values[i]
        // iterate capacity backward so each item is used at most once
        for (let c = capacity; c >= w; c--) {
            // TODO: transition (max value, ||= for subset sum, or += for count)
            dp[c] = Math.max(dp[c], dp[c - w] + v)
        }
    }

    return dp[capacity]
}
