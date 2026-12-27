const fn = (arr) => {
    if (arr.length === 0) return 0

    const best = new Array(arr.length).fill(1) // best[i] = longest valid subsequence ending at arr[i]

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < i; j++) {
            if (CAN_FOLLOW) { // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = Math.max(best[i], best[j] + 1)
            }
        }
    }

    return Math.max(...best)
}
