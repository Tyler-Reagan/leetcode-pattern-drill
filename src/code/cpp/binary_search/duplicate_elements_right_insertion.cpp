#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {  // first index i with arr[i] > target; the last copy of target is at i - 1
    int left = 0;
    int right = arr.size();  // not size - 1: the answer can be arr.size()

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
