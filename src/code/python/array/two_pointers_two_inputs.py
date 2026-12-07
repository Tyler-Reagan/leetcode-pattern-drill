def fn(arr1, arr2):
    i = 0
    j = 0
    ans = 0

    while i < len(arr1) and j < len(arr2):
        # TODO: use arr1[i] and arr2[j] to update ans
        if TAKE_FROM_ARR1:  # e.g. arr1[i] <= arr2[j]
            i += 1
        else:
            j += 1

    while i < len(arr1):  # leftovers once arr2 runs out
        # TODO: use arr1[i]
        i += 1

    while j < len(arr2):  # leftovers once arr1 runs out
        # TODO: use arr2[j]
        j += 1

    return ans
