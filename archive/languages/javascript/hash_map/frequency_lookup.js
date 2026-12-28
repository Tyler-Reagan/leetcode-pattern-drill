const fn = (arr, target) => {
    const counts = new Map() // value -> occurrences so far
    let ans = 0

    for (const num of arr) {
        ans += counts.get(target - num) || 0 // pairs with an earlier value that sum to target
        counts.set(num, (counts.get(num) || 0) + 1)
    }

    return ans
}
