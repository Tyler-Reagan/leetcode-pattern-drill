const fn = (arr) => {
    let window = 0 // summary of arr[left..right]: a sum, a count, ...
    let left = 0
    let ans = 0

    for (let right = 0; right < arr.length; right++) {
        window += arr[right]

        while (WINDOW_INVALID) { // e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left]
            left++
        }

        ans = Math.max(ans, right - left + 1) // TODO: or whatever ans tracks
    }

    return ans
}
