const fn = (root) => {
    const dfs = (node) => { // add parameters for values passed down, e.g. dfs(node, maxSoFar)
        if (!node) {
            return EMPTY // answer for an empty subtree
        }

        const left = dfs(node.left)
        const right = dfs(node.right)

        return COMBINE // this subtree's answer from node.val, left and right
    }

    return dfs(root)
}
