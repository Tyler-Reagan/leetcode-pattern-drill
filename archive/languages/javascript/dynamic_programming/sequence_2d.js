const fn = (s1, s2) => {
    const m = s1.length
    const n = s2.length
    const best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) // best[i][j] = answer for s1[0..i-1] and s2[0..j-1]; row and column 0 are empty prefixes

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) { // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            } else {
                best[i][j] = Math.max(best[i - 1][j], best[i][j - 1])
            }
        }
    }

    return best[m][n]
}
