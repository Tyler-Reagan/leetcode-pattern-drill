public int kadane(int[] arr) {
    int bestEndingHere = arr[0];
    int best = arr[0];

    for (int i = 1; i < arr.length; i++) {
        int num = arr[i];
        bestEndingHere = Math.max(bestEndingHere + num, num);  // extend the run, or start over at num
        best = Math.max(best, bestEndingHere);
    }

    return best;
}
