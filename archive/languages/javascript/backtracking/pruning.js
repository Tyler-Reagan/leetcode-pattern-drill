const fn = (n) => {
    const ans = []
    const path = [] // choices made so far

    const backtrack = () => {
        if (IS_COMPLETE) { // e.g. path.length === n
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (const choice of CHOICES) { // e.g. Array(n).keys()
            if (!IS_VALID(choice)) { // prune: this branch can't lead to an answer
                continue
            }

            path.push(choice) // TODO: also mark choice in any lookup sets
            backtrack()
            path.pop() // TODO: and unmark it
        }
    }

    backtrack()
    return ans
}
