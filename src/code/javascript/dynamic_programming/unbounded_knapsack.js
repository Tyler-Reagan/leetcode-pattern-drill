const fn = (weights, values, target) => {
    const dp = new Array(target + 1).fill(0)

    for (let i = 0; i < weights.length; i++) {
        const w = weights[i]
        const v = values[i]
        // forward loop allows reuse
        for (let c = w; c <= target; c++) {
            dp[c] = Math.max(dp[c], dp[c - w] + v)
        }
    }

    return dp[target]
}
