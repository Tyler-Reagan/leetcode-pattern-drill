public int fn(String s1, String s2) {
    int m = s1.length();
    int n = s2.length();
    int[][] best = new int[m + 1][n + 1];  // best[i][j] = answer for s1[0..i-1] and s2[0..j-1]; row and column 0 are empty prefixes

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {  // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1;
            } else {
                best[i][j] = Math.max(best[i - 1][j], best[i][j - 1]);
            }
        }
    }

    return best[m][n];
}
