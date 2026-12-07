def fn(n):
    ans = []
    path = []  # choices made so far

    def backtrack():
        if IS_COMPLETE:  # e.g. len(path) == n
            ans.append(path[:])  # copy: path keeps changing
            return

        for choice in CHOICES:  # e.g. range(n)
            if not IS_VALID(choice):  # prune: this branch can't lead to an answer
                continue

            path.append(choice)  # TODO: also mark choice in any lookup sets
            backtrack()
            path.pop()  # TODO: and unmark it

    backtrack()
    return ans
