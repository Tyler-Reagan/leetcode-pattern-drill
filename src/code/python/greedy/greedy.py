def fn(arr):
    best = 0

    for i, val in enumerate(arr):
        if i > best:
            # TODO: unreachable or invariant broken, fail or reset
            return False

        # TODO: take locally best move
        best = max(best, i + val)

    return True
