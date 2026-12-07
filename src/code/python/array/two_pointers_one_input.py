def fn(arr):
    left = 0
    right = len(arr) - 1
    ans = 0

    while left < right:
        # TODO: use arr[left] and arr[right] to update ans
        if MOVE_LEFT:  # e.g. arr[left] + arr[right] < target
            left += 1
        else:
            right -= 1

    return ans
