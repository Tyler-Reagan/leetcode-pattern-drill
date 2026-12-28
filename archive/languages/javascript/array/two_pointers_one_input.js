const fn = (arr) => {
    let left = 0
    let right = arr.length - 1
    let ans = 0

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) { // e.g. arr[left] + arr[right] < target
            left++
        } else {
            right--
        }
    }

    return ans
}
