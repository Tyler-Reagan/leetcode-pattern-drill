#include <algorithm>
#include <utility>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& intervals) {
    vector<pair<int, int>> events;
    for (const auto& interval : intervals) {
        events.push_back({interval[0], 1});  // one more active; use a weight, e.g. passengers, if each counts for more
        events.push_back({interval[1], -1});  // one fewer active; use end + 1 when ends are inclusive
    }

    sort(events.begin(), events.end());  // at equal times -1 comes first: an end frees its slot
    int active = 0;
    int best = 0;

    for (const auto& [time, delta] : events) {
        active += delta;
        best = max(best, active);
    }

    return best;  // most active at once
}
