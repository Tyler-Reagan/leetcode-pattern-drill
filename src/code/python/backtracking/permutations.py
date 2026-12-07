def fn(nums):
    ans = []
    path = []
    used = [False] * len(nums)  # used[i]: nums[i] is already in path

    def backtrack():
        if len(path) == len(nums):
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(len(nums)):  # any unused item can go next, so always loop from 0
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return ans
