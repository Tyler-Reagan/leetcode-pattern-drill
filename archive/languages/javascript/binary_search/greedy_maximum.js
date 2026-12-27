const fn = (arr) => {
    const works = (x) => { // as x grows: true, ..., true, false, ..., false
        return WORKS // e.g. can the balls be placed at least x apart?
    }

    let left = SMALLEST_POSSIBLE
    let right = LARGEST_POSSIBLE

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (works(mid)) {
            left = mid + 1 // mid works; look for something larger
        } else {
            right = mid - 1
        }
    }

    return right // largest x that works
}
