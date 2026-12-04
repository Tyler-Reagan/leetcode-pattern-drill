const fn = (root, target) => {
    let curr = root

    while (curr) {
        if (target < curr.val) {
            curr = curr.left
        } else if (target > curr.val) {
            curr = curr.right
        } else {
            return curr
        }
    }

    return null
}
