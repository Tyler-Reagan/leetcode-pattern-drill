def fn(s):
    def expand(lo, hi):  # grow while the ends match
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        return lo + 1, hi  # the palindrome is s[lo + 1:hi]

    best_lo, best_hi = 0, 0

    for i in range(len(s)):
        for lo, hi in (expand(i, i), expand(i, i + 1)):  # odd-length centre, even-length centre
            if hi - lo > best_hi - best_lo:
                best_lo, best_hi = lo, hi

    return s[best_lo:best_hi]  # to count palindromes instead, add 1 for every step expand takes
