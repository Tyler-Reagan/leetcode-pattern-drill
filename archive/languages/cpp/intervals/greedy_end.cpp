#include <algorithm>
#include <climits>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {
        return a[1] < b[1];  // by end: finishing first leaves the most room
    });
    int kept = 0;
    long long last_end = LLONG_MIN;

    for (const auto& interval : intervals) {
        if (interval[0] >= last_end) {  // no overlap with the last kept one; use > when touching counts as overlap
            kept++;
            last_end = interval[1];
        }
    }

    return (int)intervals.size() - kept;  // fewest removals; return kept for arrows or the longest chain
}
