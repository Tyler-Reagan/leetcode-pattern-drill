const fn = (nums) => {
    const ans = []
    const path = []
    const used = new Array(nums.length).fill(false) // used[i]: nums[i] is already in path

    const backtrack = () => {
        if (path.length === nums.length) {
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (let i = 0; i < nums.length; i++) { // any unused item can go next, so always loop from 0
            if (used[i]) {
                continue
            }
            used[i] = true
            path.push(nums[i])
            backtrack()
            path.pop()
            used[i] = false
        }
    }

    backtrack()
    return ans
}
