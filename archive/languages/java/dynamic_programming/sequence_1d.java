import java.util.Arrays;


public int fn(int[] arr) {
    if (arr.length == 0) return 0;

    int[] best = new int[arr.length];  // best[i] = longest valid subsequence ending at arr[i]
    Arrays.fill(best, 1);

    for (int i = 0; i < arr.length; i++) {
        for (int j = 0; j < i; j++) {
            if (CAN_FOLLOW) {  // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = Math.max(best[i], best[j] + 1);
            }
        }
    }

    return Arrays.stream(best).max().getAsInt();
}
