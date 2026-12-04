const fn = (arr) => {
    let best = 0

    for (let i = 0; i < arr.length; i++) {
        if (i > best) {
            // TODO: unreachable or invariant broken, fail or reset
            return false
        }

        // TODO: take locally best move
        best = Math.max(best, i + arr[i])
    }

    return true
}
