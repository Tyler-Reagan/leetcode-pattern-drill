def fn(nums):
    ans = 0  # missing number in 0..n: start at len(nums) and XOR in every index i too

    for num in nums:
        ans ^= num  # x ^ x = 0 and x ^ 0 = x, so every pair cancels

    return ans  # the value without a partner
