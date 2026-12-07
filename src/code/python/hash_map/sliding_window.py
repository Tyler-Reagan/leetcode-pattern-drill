from collections import defaultdict


def fn(s):
    counts = defaultdict(int)  # char -> occurrences in s[left..right]
    left = 0
    ans = 0

    for right, char in enumerate(s):
        counts[char] += 1

        while WINDOW_INVALID:  # e.g. counts[char] > 1 for no repeats
            counts[s[left]] -= 1
            left += 1

        ans = max(ans, right - left + 1)

    return ans
