def fn(nums):
    nums.sort()  # equal values sit next to each other
    ans = []
    path = []

    def backtrack(start):
        ans.append(path[:])  # subsets: every path is an answer

        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue  # this value was already tried at this level
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return ans  # permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] and not used[i - 1]
