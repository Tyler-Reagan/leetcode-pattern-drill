// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -Infinity
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        Math.max(a, b)


const fn = (sizes, goal) => {
    const best = new Array(goal + 1).fill(NOTHING) // best[x] = answer for a total of exactly x
    best[0] = EMPTY // total 0: choose nothing

    for (const size of sizes) {
        for (let x = goal; x >= size; x--) { // backward: best[x - size] doesn't use this item yet, so it's used at most once
            best[x] = MERGE(best[x], EXTEND(best[x - size]))
        }
    }

    return best[goal]
}
