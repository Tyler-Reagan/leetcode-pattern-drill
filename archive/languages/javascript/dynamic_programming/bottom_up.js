const fn = (arr) => {
    const n = arr.length
    const best = new Array(n + 1).fill(0) // best[i] = answer for arr[0..i-1], the first i elements
    best[0] = EMPTY // answer for no elements

    for (let i = 1; i <= n; i++) { // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n]
}
