const fn = (arr, k) => {
    const countAtMost = (limit) => { // subarrays whose window stays within limit
        if (limit < 0) return 0

        const counts = new Map()
        let left = 0
        let total = 0

        for (let right = 0; right < arr.length; right++) {
            counts.set(arr[right], (counts.get(arr[right]) || 0) + 1)

            while (OVER_LIMIT) { // e.g. counts.size > limit
                counts.set(arr[left], counts.get(arr[left]) - 1)
                if (counts.get(arr[left]) === 0) {
                    counts.delete(arr[left])
                }
                left++
            }

            total += right - left + 1 // every valid window that ends at right
        }

        return total
    }

    return countAtMost(k) - countAtMost(k - 1) // exactly k = at most k minus at most k - 1
}
