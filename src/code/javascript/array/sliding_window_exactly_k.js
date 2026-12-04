const fn = (arr, k) => {
    const atMost = (limit) => {
        if (limit < 0) return 0
        const counts = new Map()
        let left = 0
        let ans = 0

        for (let right = 0; right < arr.length; right++) {
            // TODO: add arr[right] to window state
            counts.set(arr[right], (counts.get(arr[right]) || 0) + 1)

            while (WINDOW_EXCEEDS_LIMIT) {
                // TODO: remove arr[left] from window state
                const next = counts.get(arr[left]) - 1
                if (next === 0) counts.delete(arr[left])
                else counts.set(arr[left], next)
                left++
            }

            ans += right - left + 1
        }

        return ans
    }

    return atMost(k) - atMost(k - 1)
}
