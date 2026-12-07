def fn(arr):
    window = 0  # summary of arr[left..right]: a sum, a count, ...
    left = 0
    ans = 0

    for right in range(len(arr)):
        window += arr[right]

        while WINDOW_INVALID:  # e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left]
            left += 1

        ans = max(ans, right - left + 1)  # TODO: or whatever ans tracks

    return ans
