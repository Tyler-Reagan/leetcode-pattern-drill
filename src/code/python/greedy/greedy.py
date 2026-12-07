def fn(nums):  # Jump Game: can you reach the last index?
    farthest = 0  # farthest index reachable so far

    for i, jump in enumerate(nums):
        if i > farthest:
            return False  # stuck: nothing reachable gets to i
        farthest = max(farthest, i + jump)

    return True
