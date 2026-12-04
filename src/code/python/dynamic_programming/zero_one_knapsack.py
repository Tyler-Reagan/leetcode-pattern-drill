def fn(weights, values, capacity):
    dp = [0] * (capacity + 1)

    for w, v in zip(weights, values):
        # backward loop uses each item once
        for c in range(capacity, w - 1, -1):
            dp[c] = max(dp[c], dp[c - w] + v)

    return dp[capacity]
