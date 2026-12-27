#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    auto works = [&](int x) {  // as x grows: true, ..., true, false, ..., false
        return WORKS;  // e.g. can the balls be placed at least x apart?
    };

    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(mid)) {
            left = mid + 1;  // mid works; look for something larger
        } else {
            right = mid - 1;
        }
    }

    return right;  // largest x that works
}
