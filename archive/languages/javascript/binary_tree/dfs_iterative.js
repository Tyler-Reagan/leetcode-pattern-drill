const fn = (root) => { // in-order: left subtree, node, right subtree
    const stack = []
    let node = root
    const ans = []

    while (stack.length || node) {
        while (node) { // go as far left as possible
            stack.push(node)
            node = node.left
        }

        node = stack.pop()
        ans.push(node.val) // TODO: visit node; a BST yields values in sorted order
        node = node.right
    }

    return ans
}
