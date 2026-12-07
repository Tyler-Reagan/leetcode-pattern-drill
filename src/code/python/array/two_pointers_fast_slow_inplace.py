def fn(arr):
    write = 0  # arr[:write] holds the elements kept so far

    for read in range(len(arr)):
        if KEEP:  # e.g. arr[read] != 0
            arr[write] = arr[read]
            write += 1

    return write  # new length
