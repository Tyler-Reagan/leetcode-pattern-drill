const fn = (arr, target) => {
    const counts = new Map()
    const seen = new Map()
    let ans = 0

    for (let i = 0; i < arr.length; i++) {
        const x = arr[i]
        const complement = target - x
        if (seen.has(complement)) {
            // TODO: handle complement match (e.g. return [seen.get(complement), i])
            ans += counts.get(complement)
        }

        // TODO: record x in seen / counts
        seen.set(x, i)
        counts.set(x, (counts.get(x) || 0) + 1)
    }

    return ans
}
