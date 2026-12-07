def fn(arr):
    n = len(arr)
    best = [0] * (n + 1)  # best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY  # answer for no elements

    for i in range(1, n + 1):  # smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE  # from best[i - 1], best[i - 2], ... or best[j] for j < i

    return best[n]
