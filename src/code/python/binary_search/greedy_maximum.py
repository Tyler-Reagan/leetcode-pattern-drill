def fn(arr):
    def works(x):  # as x grows: True, ..., True, False, ..., False
        return WORKS  # e.g. can the balls be placed at least x apart?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            left = mid + 1  # mid works; look for something larger
        else:
            right = mid - 1

    return right  # largest x that works
