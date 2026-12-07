const fn = (nums) => {
    const ans = []
    const path = [] // choices made so far

    const backtrack = (start) => {
        if (IS_COMPLETE) { // e.g. path.length === k; for subsets, record every path and skip the return
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (let i = start; i < nums.length; i++) {
            path.push(nums[i]) // choose
            backtrack(i + 1) // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
            path.pop() // un-choose
        }
    }

    backtrack(0)
    return ans
}
