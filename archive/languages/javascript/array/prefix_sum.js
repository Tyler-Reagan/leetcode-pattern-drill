const fn = (arr) => {
    const prefix = new Array(arr.length + 1).fill(0) // prefix[i] = sum of arr[0..i-1]

    for (let i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i]
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
}
