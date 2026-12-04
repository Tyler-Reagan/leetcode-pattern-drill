const fn = (arr) => {
    let best = 0

    for (let i = 0; i < arr.length; i++) {
        if (i > best) {
            return false
        }

        best = Math.max(best, i + arr[i])
    }

    return true
}
