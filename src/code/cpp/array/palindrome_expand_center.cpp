#include <string>
#include <utility>

using namespace std;


pair<int, int> expand(const string& s, int lo, int hi) {  // grow while the ends match
    while (lo >= 0 && hi < (int)s.size() && s[lo] == s[hi]) {
        lo--;
        hi++;
    }
    return {lo + 1, hi};  // the palindrome is s.substr(lo + 1, hi - lo - 1)
}

string fn(string s) {
    int best_lo = 0;
    int best_hi = 0;

    for (int i = 0; i < (int)s.size(); i++) {
        for (auto [lo, hi] : {expand(s, i, i), expand(s, i, i + 1)}) {  // odd-length centre, even-length centre
            if (hi - lo > best_hi - best_lo) {
                best_lo = lo;
                best_hi = hi;
            }
        }
    }

    return s.substr(best_lo, best_hi - best_lo);  // to count palindromes instead, add 1 for every step expand takes
}
