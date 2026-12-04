def fn(weights, values, capacity):
    dp = [0] * (capacity + 1)

    for w, v in zip(weights, values):
        # iterate capacity backward so each item is used at most once
        for c in range(capacity, w - 1, -1):
            # TODO: transition (max value, |= for subset sum, or += for count)
            dp[c] = max(dp[c], dp[c - w] + v)

    return dp[capacity]
