const fn = (arr, k) => {
    const window = [] // indices; their values decrease front to back, so the front is the max
    let head = 0 // window[head..] is the live deque
    const ans = []

    for (let i = 0; i < arr.length; i++) {
        while (window.length > head && arr[window[window.length - 1]] <= arr[i]) { // >= for the window min
            window.pop() // can't be the max while arr[i] is in the window
        }
        window.push(i)

        if (window[head] <= i - k) {
            head++ // front index slid out of the window
        }

        if (i >= k - 1) { // the first full window ends at index k - 1
            ans.push(arr[window[head]])
        }
    }

    return ans
}
