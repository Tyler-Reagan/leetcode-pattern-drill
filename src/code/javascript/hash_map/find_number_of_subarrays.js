const fn = (arr, k) => {
    const prefixCounts = new Map() // prefix sum -> how many times seen
    prefixCounts.set(0, 1) // the empty prefix
    let prefix = 0
    let ans = 0

    for (const num of arr) {
        prefix += num // TODO: or whatever running value the problem uses
        ans += prefixCounts.get(prefix - k) || 0 // subarrays ending here that sum to k
        prefixCounts.set(prefix, (prefixCounts.get(prefix) || 0) + 1)
    }

    return ans
}
