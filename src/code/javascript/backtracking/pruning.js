const fn = (candidates) => {
    const ans = []

    const backtrack = (curr, state) => {
        if (BASE_CASE) {
            ans.push([...curr])
            return
        }

        for (const choice of candidates) {
            if (!isValid(choice, state)) {
                continue
            }

            // TODO: update state
            curr.push(choice)
            backtrack(curr, state)
            // TODO: undo state
            curr.pop()
        }
    }

    backtrack([], INITIAL_STATE)
    return ans
}
