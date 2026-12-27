const fn = (arr) => {
    const memo = new Map()

    const best = (i) => { // best(i) = answer for arr[0..i-1], the first i elements
        if (i === 0) {
            return EMPTY // answer for no elements
        }
        if (memo.has(i)) {
            return memo.get(i)
        }

        const ans = RECURRENCE // from best(i - 1), best(i - 2), ... or best(j) for j < i
        memo.set(i, ans)
        return ans
    }

    return best(arr.length)
}
