const fn = (intervals) => {
    intervals.sort((a, b) => a[1] - b[1]) // by end: finishing first leaves the most room
    let kept = 0
    let lastEnd = -Infinity

    for (const [start, end] of intervals) {
        if (start >= lastEnd) { // no overlap with the last kept one; use > when touching counts as overlap
            kept += 1
            lastEnd = end
        }
    }

    return intervals.length - kept // fewest removals; return kept for arrows or the longest chain
}
