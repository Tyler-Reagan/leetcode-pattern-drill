const fn = (root) => {
    if (!root) {
        return []
    }

    const queue = [root]
    let head = 0 // queue[head..] is what's still waiting
    const ans = []

    while (head < queue.length) {
        const level = []
        const levelEnd = queue.length // the queue holds exactly one level right now

        while (head < levelEnd) {
            const node = queue[head++]
            level.push(node.val)
            if (node.left) {
                queue.push(node.left)
            }
            if (node.right) {
                queue.push(node.right)
            }
        }

        ans.push(level) // TODO: or whatever each level contributes
    }

    return ans
}
