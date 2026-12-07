#include <algorithm>
#include <string>
#include <unordered_map>

using namespace std;


int fn(string s) {
    unordered_map<char, int> counts;  // char -> occurrences in s[left..right]
    int left = 0;
    int ans = 0;

    for (int right = 0; right < (int)s.size(); right++) {
        char ch = s[right];
        counts[ch]++;

        while (WINDOW_INVALID) {  // e.g. counts[ch] > 1 for no repeats
            counts[s[left]]--;
            left++;
        }

        ans = max(ans, right - left + 1);
    }

    return ans;
}
