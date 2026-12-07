def fn(nums):
    ans = []
    path = []  # choices made so far

    def backtrack(start):
        if IS_COMPLETE:  # e.g. len(path) == k; for subsets, record every path and skip the return
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(start, len(nums)):
            path.append(nums[i])  # choose
            backtrack(i + 1)  # explore; pass i to allow reuse, or loop from 0 with a used set for permutations
            path.pop()  # un-choose

    backtrack(0)
    return ans
