# Slot          Fewest items   Count ways   Max value
# NOTHING       inf            0            -inf
# EMPTY         0              1            0
# EXTEND(r)     r + 1          r            r + value
# MERGE(a, b)   min(a, b)      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:  # items outer: counts combinations, not orderings
        for x in range(size, goal + 1):  # forward: best[x - size] may already use this item, so it can repeat
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
