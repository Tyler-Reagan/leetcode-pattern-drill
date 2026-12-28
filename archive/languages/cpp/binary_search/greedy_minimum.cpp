#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    auto works = [&](int x) {  // as x grows: false, ..., false, true, ..., true
        return WORKS;  // e.g. can every pile be eaten at speed x in time?
    };

    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(mid)) {
            right = mid - 1;  // mid works; look for something smaller
        } else {
            left = mid + 1;
        }
    }

    return left;  // smallest x that works
}
