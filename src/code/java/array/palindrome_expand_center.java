public String fn(String s) {
    int bestLo = 0;
    int bestHi = 0;

    for (int i = 0; i < s.length(); i++) {
        for (int[] range : new int[][]{expand(s, i, i), expand(s, i, i + 1)}) {  // odd-length centre, even-length centre
            if (range[1] - range[0] > bestHi - bestLo) {
                bestLo = range[0];
                bestHi = range[1];
            }
        }
    }

    return s.substring(bestLo, bestHi);  // to count palindromes instead, add 1 for every step expand takes
}

private int[] expand(String s, int lo, int hi) {  // grow while the ends match
    while (lo >= 0 && hi < s.length() && s.charAt(lo) == s.charAt(hi)) {
        lo--;
        hi++;
    }
    return new int[]{lo + 1, hi};  // the palindrome is s.substring(lo + 1, hi)
}
