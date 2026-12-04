public boolean fn(int[] arr) {
    int best = 0;

    for (int i = 0; i < arr.length; i++) {
        if (i > best) {
            return false;
        }

        best = Math.max(best, i + arr[i]);
    }

    return true;
}
