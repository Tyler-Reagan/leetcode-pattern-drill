def fn(arr):
    best = 0

    for i, val in enumerate(arr):
        if i > best:
            return False

        best = max(best, i + val)

    return True
