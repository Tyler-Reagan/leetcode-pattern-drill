from collections import deque


def fn(arr, k):
    dq = deque()
    ans = []

    for i, num in enumerate(arr):
        # TODO: flip <= to >= for sliding window minimum
        while dq and arr[dq[-1]] <= num:
            dq.pop()
        dq.append(i)

        if dq[0] <= i - k:
            dq.popleft()

        if i >= k - 1:
            ans.append(arr[dq[0]])

    return ans
