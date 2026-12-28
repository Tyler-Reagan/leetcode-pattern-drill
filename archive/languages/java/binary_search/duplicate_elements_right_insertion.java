// first index i with arr[i] > target; the last copy of target is at i - 1
public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length;  // not length - 1: the answer can be arr.length

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
