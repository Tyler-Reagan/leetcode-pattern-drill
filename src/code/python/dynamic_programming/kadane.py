def kadane(arr: list[int]) -> int:
    best_ending_here = best = arr[0]

    for num in arr[1:]:
        best_ending_here = max(best_ending_here + num, num)  # extend the run, or start over at num
        best = max(best, best_ending_here)

    return best
