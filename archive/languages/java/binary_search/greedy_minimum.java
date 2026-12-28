public int fn(int[] arr) {
    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(arr, mid)) {
            right = mid - 1;  // mid works; look for something smaller
        } else {
            left = mid + 1;
        }
    }

    return left;  // smallest x that works
}

// as x grows: false, ..., false, true, ..., true
private boolean works(int[] arr, int x) {
    return WORKS;  // e.g. can every pile be eaten at speed x in time?
}
