const fn = (arr) => {
    const works = (x) => { // as x grows: false, ..., false, true, ..., true
        return WORKS // e.g. can every pile be eaten at speed x in time?
    }

    let left = SMALLEST_POSSIBLE
    let right = LARGEST_POSSIBLE

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (works(mid)) {
            right = mid - 1 // mid works; look for something smaller
        } else {
            left = mid + 1
        }
    }

    return left // smallest x that works
}
