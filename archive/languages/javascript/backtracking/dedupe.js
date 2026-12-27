const fn = (nums) => {
    nums.sort((a, b) => a - b) // equal values sit next to each other
    const ans = []
    const path = []

    const backtrack = (start) => {
        ans.push([...path]) // subsets: every path is an answer

        for (let i = start; i < nums.length; i++) {
            if (i > start && nums[i] === nums[i - 1]) {
                continue // this value was already tried at this level
            }
            path.push(nums[i])
            backtrack(i + 1)
            path.pop()
        }
    }

    backtrack(0)
    return ans // permutations: loop from 0 with used[], and skip when nums[i] === nums[i - 1] && !used[i - 1]
}
