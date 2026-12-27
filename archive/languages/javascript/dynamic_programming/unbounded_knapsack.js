// Slot          Fewest items   Count ways   Max value
// NOTHING       Infinity       0            -Infinity
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   Math.min(a, b) a + b        Math.max(a, b)


const fn = (sizes, goal) => {
    const best = new Array(goal + 1).fill(NOTHING) // best[x] = answer for a total of exactly x
    best[0] = EMPTY // total 0: choose nothing

    for (const size of sizes) { // items outer: counts combinations, not orderings
        for (let x = size; x <= goal; x++) { // forward: best[x - size] may already use this item, so it can repeat
            best[x] = MERGE(best[x], EXTEND(best[x - size]))
        }
    }

    return best[goal]
}
