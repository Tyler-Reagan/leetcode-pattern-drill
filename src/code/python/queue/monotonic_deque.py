from collections import deque


def fn(arr, k):
    window = deque()  # indices; their values decrease front to back, so the front is the max
    ans = []

    for i, num in enumerate(arr):
        while window and arr[window[-1]] <= num:  # >= for the window min
            window.pop()  # can't be the max while num is in the window
        window.append(i)

        if window[0] <= i - k:
            window.popleft()  # front index slid out of the window

        if i >= k - 1:  # the first full window ends at index k - 1
            ans.append(arr[window[0]])

    return ans
