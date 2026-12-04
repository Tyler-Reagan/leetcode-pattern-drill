def fn(s):
    matching = {')': '(', ']': '[', '}': '{'}
    stack = []

    for ch in s:
        if ch in matching:
            # TODO: check saved state or matching top before popping
            if not stack or stack[-1] != matching[ch]:
                return False
            stack.pop()
        else:
            # TODO: push token (or (val, extra_state) pair)
            stack.append(ch)

    return not stack
