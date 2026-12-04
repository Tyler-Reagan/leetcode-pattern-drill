from collections import defaultdict


def fn(arr, target):
    counts = defaultdict(int)
    seen = {}
    ans = 0

    for i, x in enumerate(arr):
        complement = target - x
        if complement in seen:
            # TODO: handle complement match (e.g. return [seen[complement], i])
            ans += counts[complement]

        # TODO: record x in seen / counts
        seen[x] = i
        counts[x] += 1

    return ans
