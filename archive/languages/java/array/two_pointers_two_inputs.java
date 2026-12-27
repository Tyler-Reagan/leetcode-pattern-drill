public int fn(int[] arr1, int[] arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < arr1.length && j < arr2.length) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) {  // e.g. arr1[i] <= arr2[j]
            i++;
        } else {
            j++;
        }
    }

    while (i < arr1.length) {  // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++;
    }

    while (j < arr2.length) {  // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++;
    }

    return ans;
}
