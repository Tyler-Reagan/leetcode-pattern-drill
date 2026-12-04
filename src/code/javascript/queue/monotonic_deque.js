const fn = (arr, k) => {
    const dq = []
    let head = 0
    const ans = []

    for (let i = 0; i < arr.length; i++) {
        // TODO: flip <= to >= for sliding window minimum
        while (dq.length > head && arr[dq[dq.length - 1]] <= arr[i]) {
            dq.pop()
        }
        dq.push(i)

        if (dq[head] <= i - k) {
            head++
        }

        if (i >= k - 1) {
            ans.push(arr[dq[head]])
        }
    }

    return ans
}
