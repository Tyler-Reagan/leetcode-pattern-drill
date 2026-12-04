def fn(arr):
    write = 0

    for read in range(len(arr)):
        if KEEP_CONDITION:
            arr[write] = arr[read]
            write += 1

    return write
