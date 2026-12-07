def fn(arr):
    def works(x):  # as x grows: False, ..., False, True, ..., True
        return WORKS  # e.g. can every pile be eaten at speed x in time?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            right = mid - 1  # mid works; look for something smaller
        else:
            left = mid + 1

    return left  # smallest x that works
