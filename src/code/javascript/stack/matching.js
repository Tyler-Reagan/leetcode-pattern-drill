const fn = (s) => {
    const matching = { ')': '(', ']': '[', '}': '{' }
    const stack = []

    for (const ch of s) {
        if (ch in matching) {
            if (!stack.length || stack[stack.length - 1] !== matching[ch]) {
                return false
            }
            stack.pop()
        } else {
            stack.push(ch)
        }
    }

    return stack.length === 0
}
