from collections import defaultdict


def fn(arr, k):
    def count_at_most(limit):  # subarrays whose window stays within limit
        if limit < 0:
            return 0

        counts = defaultdict(int)
        left = 0
        total = 0

        for right, num in enumerate(arr):
            counts[num] += 1

            while OVER_LIMIT:  # e.g. len(counts) > limit
                counts[arr[left]] -= 1
                if counts[arr[left]] == 0:
                    del counts[arr[left]]
                left += 1

            total += right - left + 1  # every valid window that ends at right

        return total

    return count_at_most(k) - count_at_most(k - 1)  # exactly k = at most k minus at most k - 1
