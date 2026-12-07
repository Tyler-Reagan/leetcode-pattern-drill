from collections import defaultdict


def fn(arr, k):
    prefix_counts = defaultdict(int)  # prefix sum -> how many times seen
    prefix_counts[0] = 1  # the empty prefix
    prefix = 0
    ans = 0

    for num in arr:
        prefix += num  # TODO: or whatever running value the problem uses
        ans += prefix_counts[prefix - k]  # subarrays ending here that sum to k
        prefix_counts[prefix] += 1

    return ans
