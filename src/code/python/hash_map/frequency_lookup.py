from collections import defaultdict


def fn(arr, target):
    counts = defaultdict(int)
    seen = {}
    ans = 0

    for i, x in enumerate(arr):
        complement = target - x
        if complement in seen:
            ans += counts[complement]

        seen[x] = i
        counts[x] += 1

    return ans
