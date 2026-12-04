const fn = (arr) => {
    const n = arr.length
    if (n === 0) return 0

    const dp = new Array(n).fill(1)
    let ans = 1

    for (let i = 0; i < n; i++) {
        for (let j = 0; j < i; j++) {
            if (CONDITION(arr[j], arr[i])) {
                // TODO: transition extending subsequence ending at j
                dp[i] = Math.max(dp[i], dp[j] + 1)
            }
        }
        ans = Math.max(ans, dp[i])
    }

    return ans
}
