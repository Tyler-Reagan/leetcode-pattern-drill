const fn = (s) => {
    const expand = (lo, hi) => { // grow while the ends match
        while (lo >= 0 && hi < s.length && s[lo] === s[hi]) {
            lo -= 1
            hi += 1
        }
        return [lo + 1, hi] // the palindrome is s.slice(lo + 1, hi)
    }

    let bestLo = 0
    let bestHi = 0

    for (let i = 0; i < s.length; i++) {
        for (const [lo, hi] of [expand(i, i), expand(i, i + 1)]) { // odd-length centre, even-length centre
            if (hi - lo > bestHi - bestLo) {
                bestLo = lo
                bestHi = hi
            }
        }
    }

    return s.slice(bestLo, bestHi) // to count palindromes instead, add 1 for every step expand takes
}
