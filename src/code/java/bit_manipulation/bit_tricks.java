public void fn(int n, int k) {  // use >>> for an unsigned shift
    int isSet = (n >> k) & 1;  // test bit k
    int setK = n | (1 << k);  // set bit k
    int clearK = n & ~(1 << k);  // clear bit k
    int toggleK = n ^ (1 << k);  // toggle bit k
    int lowest = n & -n;  // lowest set bit, as a value
    int dropLowest = n & (n - 1);  // n with its lowest set bit removed
    int count = Integer.bitCount(n);  // set bits
    boolean isPowerOfTwo = n > 0 && (n & (n - 1)) == 0;
}
