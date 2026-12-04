def fn(arr):
    n = len(arr)
    if n == 0:
        return 0

    dp = [1] * n

    for i in range(n):
        for j in range(i):
            if CONDITION(arr[j], arr[i]):
                # TODO: transition extending subsequence ending at j
                dp[i] = max(dp[i], dp[j] + 1)

    return max(dp)
