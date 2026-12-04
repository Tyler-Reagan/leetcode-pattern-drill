const fn = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0])
    const merged = []

    for (const [start, end] of intervals) {
        if (merged.length && start <= merged[merged.length - 1][1]) {
            // TODO: handle overlap (merge or drop)
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], end)
        } else {
            merged.push([start, end])
        }
    }

    return merged
}
