const fn = (arr) => {
    const stack = [] // indices; their values decrease from bottom to top
    const ans = new Array(arr.length).fill(-1) // ans[i] = next greater value after arr[i], or -1

    for (let i = 0; i < arr.length; i++) {
        const num = arr[i]
        while (stack.length && arr[stack[stack.length - 1]] < num) {
            ans[stack.pop()] = num // TODO: num is the first greater value after the popped index
        }
        stack.push(i)
    }

    return ans
}
