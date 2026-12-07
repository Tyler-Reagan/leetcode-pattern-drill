def fn(arr, target):
    counts = {}  # value -> occurrences so far
    ans = 0

    for num in arr:
        ans += counts.get(target - num, 0)  # pairs with an earlier value that sum to target
        counts[num] = counts.get(num, 0) + 1

    return ans
