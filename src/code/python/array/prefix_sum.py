def fn(arr):
    prefix = [0] * (len(arr) + 1)  # prefix[i] = sum of arr[:i]

    for i, num in enumerate(arr):
        prefix[i + 1] = prefix[i] + num

    # sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
