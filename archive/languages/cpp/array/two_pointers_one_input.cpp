#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int left = 0;
    int right = (int)arr.size() - 1;
    int ans = 0;

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) {  // e.g. arr[left] + arr[right] < target
            left++;
        } else {
            right--;
        }
    }

    return ans;
}
