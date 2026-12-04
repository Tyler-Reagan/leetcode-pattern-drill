from collections import defaultdict


def fn(arr, k):
    def at_most(limit):
        if limit < 0:
            return 0
        counts = defaultdict(int)
        left = 0
        ans = 0

        for right, num in enumerate(arr):
            # TODO: add num to window state
            counts[num] += 1

            while WINDOW_EXCEEDS_LIMIT:
                # TODO: remove arr[left] from window state
                counts[arr[left]] -= 1
                if counts[arr[left]] == 0:
                    del counts[arr[left]]
                left += 1

            ans += right - left + 1

        return ans

    return at_most(k) - at_most(k - 1)
