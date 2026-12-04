public boolean fn(int[] arr) {
    int best = 0;

    for (int i = 0; i < arr.length; i++) {
        if (i > best) {
            // TODO: unreachable or invariant broken, fail or reset
            return false;
        }

        // TODO: take locally best move
        best = Math.max(best, i + arr[i]);
    }

    return true;
}
