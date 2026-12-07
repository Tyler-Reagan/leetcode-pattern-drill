def fn(nums):
    n = len(nums)
    ans = []

    for mask in range(1 << n):  # each of the 2^n masks is one subset
        ans.append([nums[i] for i in range(n) if mask >> i & 1])  # bit i set: nums[i] is in

    return ans
