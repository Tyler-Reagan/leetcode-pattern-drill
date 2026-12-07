const fn = (nums) => { // Jump Game: can you reach the last index?
    let farthest = 0 // farthest index reachable so far

    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i])
    }

    return true
}
