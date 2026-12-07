def fn(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:  # [left, right] still unsearched
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1  # not found; left is where target would be inserted
