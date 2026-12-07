public boolean fn(int[] nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;

    for (int i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i]);
    }

    return true;
}
