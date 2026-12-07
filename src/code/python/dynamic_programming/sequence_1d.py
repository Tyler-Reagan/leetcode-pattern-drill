def fn(arr):
    if not arr:
        return 0

    best = [1] * len(arr)  # best[i] = longest valid subsequence ending at arr[i]

    for i in range(len(arr)):
        for j in range(i):
            if CAN_FOLLOW:  # can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1)

    return max(best)
