def fn(weights, values, target):
    dp = [0] * (target + 1)

    for w, v in zip(weights, values):
        # iterate capacity forward so each item can be reused
        for c in range(w, target + 1):
            # TODO: transition (max value, min coins, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v)

    return dp[target]
