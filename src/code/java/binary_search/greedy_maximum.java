public int fn(int[] arr) {
    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(arr, mid)) {
            left = mid + 1;  // mid works; look for something larger
        } else {
            right = mid - 1;
        }
    }

    return right;  // largest x that works
}

// as x grows: true, ..., true, false, ..., false
private boolean works(int[] arr, int x) {
    return WORKS;  // e.g. can the balls be placed at least x apart?
}
