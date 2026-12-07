const fn = (arr, target) => {
    let left = 0
    let right = arr.length - 1

    while (left <= right) { // [left, right] still unsearched
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] === target) {
            return mid
        }
        if (arr[mid] < target) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1 // not found; left is where target would be inserted
}
