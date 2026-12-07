def fn(intervals):
    intervals.sort(key=lambda x: x[1])  # by end: finishing first leaves the most room
    kept = 0
    last_end = float('-inf')

    for start, end in intervals:
        if start >= last_end:  # no overlap with the last kept one; use > when touching counts as overlap
            kept += 1
            last_end = end

    return len(intervals) - kept  # fewest removals; return kept for arrows or the longest chain
