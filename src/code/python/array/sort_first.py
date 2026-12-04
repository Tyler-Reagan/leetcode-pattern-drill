def fn(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            # TODO: handle overlap (merge or drop)
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])

    return merged
