const fn = (arr, target) => { // first index i with arr[i] > target; the last copy of target is at i - 1
    let left = 0
    let right = arr.length // not length - 1: the answer can be arr.length

    while (left < right) {
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] > target) {
            right = mid // mid may be the answer, so keep it
        } else {
            left = mid + 1
        }
    }

    return left
}
