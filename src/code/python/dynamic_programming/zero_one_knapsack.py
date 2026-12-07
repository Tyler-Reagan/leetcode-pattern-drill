# Slot          Can reach   Count ways   Max value
# NOTHING       False       0            -inf
# EMPTY         True        1            0
# EXTEND(r)     r           r            r + value
# MERGE(a, b)   a or b      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:
        for x in range(goal, size - 1, -1):  # backward: best[x - size] doesn't use this item yet, so it's used at most once
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
