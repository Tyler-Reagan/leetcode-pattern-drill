const fn = (n, k) => { // 32-bit signed ints; use >>> for an unsigned shift
    const isSet = (n >> k) & 1 // test bit k
    const setK = n | (1 << k) // set bit k
    const clearK = n & ~(1 << k) // clear bit k
    const toggleK = n ^ (1 << k) // toggle bit k
    const lowest = n & -n // lowest set bit, as a value
    const dropLowest = n & (n - 1) // n with its lowest set bit removed
    let count = 0
    for (let m = n; m !== 0; m &= m - 1) count++ // set bits: each step drops the lowest one
    const isPowerOfTwo = n > 0 && (n & (n - 1)) === 0
}
