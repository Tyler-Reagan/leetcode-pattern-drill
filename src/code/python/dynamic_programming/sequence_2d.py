def fn(s1, s2):
    m, n = len(s1), len(s2)
    best = [[0] * (n + 1) for _ in range(m + 1)]  # best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:  # last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            else:
                best[i][j] = max(best[i - 1][j], best[i][j - 1])

    return best[m][n]
