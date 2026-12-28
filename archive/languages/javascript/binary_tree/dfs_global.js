const fn = (root) => {
    let best = 0 // the best path can bend through any node, so it lives outside the recursion

    const dfs = (node) => { // returns the best single branch going down from node
        if (!node) {
            return 0
        }

        const left = dfs(node.left)
        const right = dfs(node.right)
        best = Math.max(best, left + right) // the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

        return 1 + Math.max(left, right) // only one branch can continue up to the parent
    }

    dfs(root)
    return best
}
