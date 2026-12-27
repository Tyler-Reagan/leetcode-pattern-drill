const kadane = (arr) => {
    let bestEndingHere = arr[0]
    let best = arr[0]

    for (let i = 1; i < arr.length; i++) {
        bestEndingHere = Math.max(bestEndingHere + arr[i], arr[i]) // extend the run, or start over at arr[i]
        best = Math.max(best, bestEndingHere)
    }

    return best
}
