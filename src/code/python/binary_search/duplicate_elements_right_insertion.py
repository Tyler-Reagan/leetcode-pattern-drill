def fn(arr, target):  # first index i with arr[i] > target; the last copy of target is at i - 1
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] > target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
