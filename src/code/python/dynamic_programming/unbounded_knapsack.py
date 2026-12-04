def fn(weights, values, target):
    dp = [0] * (target + 1)

    for w, v in zip(weights, values):
        # forward loop allows reuse
        for c in range(w, target + 1):
            dp[c] = max(dp[c], dp[c - w] + v)

    return dp[target]
