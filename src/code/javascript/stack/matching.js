const fn = (s) => {
    const matching = { ')': '(', ']': '[', '}': '{' }
    const stack = []

    for (const ch of s) {
        if (ch in matching) {
            // TODO: check saved state or matching top before popping
            if (!stack.length || stack[stack.length - 1] !== matching[ch]) {
                return false
            }
            stack.pop()
        } else {
            // TODO: push token (or [val, extraState] pair)
            stack.push(ch)
        }
    }

    return stack.length === 0
}
