def fn(arr):
    stack = []  # indices; their values increase from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next smaller value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] > num:
            ans[stack.pop()] = num  # TODO: num is the first smaller value after the popped index
        stack.append(i)

    return ans
