const fn = (nums) => {
    const n = nums.length
    const ans = []

    for (let mask = 0; mask < (1 << n); mask++) { // each of the 2^n masks is one subset
        ans.push(nums.filter((_, i) => (mask >> i) & 1)) // bit i set: nums[i] is in
    }

    return ans
}
