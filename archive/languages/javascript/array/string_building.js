const fn = (s) => {
    const parts = []

    for (const char of s) {
        parts.push(char) // TODO: append whatever piece belongs in the output
    }

    return parts.join('') // one O(n) join; += in a loop can be O(n^2)
}
