def fn(intervals):
    events = []
    for start, end in intervals:
        events.append((start, 1))  # one more active; use a weight, e.g. passengers, if each counts for more
        events.append((end, -1))  # one fewer active; use end + 1 when ends are inclusive

    events.sort()  # at equal times -1 comes first: an end frees its slot for a start at the same time
    active = 0
    best = 0

    for _, delta in events:
        active += delta
        best = max(best, active)

    return best  # most active at once
