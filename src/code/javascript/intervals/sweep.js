const fn = (intervals) => {
    const events = []
    for (const [start, end] of intervals) {
        events.push([start, 1]) // one more active; use a weight, e.g. passengers, if each counts for more
        events.push([end, -1]) // one fewer active; use end + 1 when ends are inclusive
    }

    events.sort((a, b) => a[0] - b[0] || a[1] - b[1]) // at equal times -1 comes first: an end frees its slot
    let active = 0
    let best = 0

    for (const [, delta] of events) {
        active += delta
        best = Math.max(best, active)
    }

    return best // most active at once
}
