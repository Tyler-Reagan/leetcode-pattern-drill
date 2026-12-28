function fn(s) {
    const counts = new Map() // char -> occurrences in s[left..right]
    let left = 0
    let ans = 0

    for (let right = 0; right < s.length; right++) {
        const char = s[right]
        counts.set(char, (counts.get(char) || 0) + 1)

        while (WINDOW_INVALID) { // e.g. counts.get(char) > 1 for no repeats
            counts.set(s[left], counts.get(s[left]) - 1)
            left += 1
        }

        ans = Math.max(ans, right - left + 1)
    }

    return ans
}
