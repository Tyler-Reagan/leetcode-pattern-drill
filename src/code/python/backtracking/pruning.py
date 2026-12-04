def fn(candidates):
    ans = []

    def backtrack(curr, state):
        if BASE_CASE:
            ans.append(list(curr))
            return

        for choice in candidates:
            if not is_valid(choice, state):
                continue

            # TODO: update state
            curr.append(choice)
            backtrack(curr, state)
            # TODO: undo state
            curr.pop()

    backtrack([], INITIAL_STATE)
    return ans
