#include <vector>

using namespace std;


int fn(vector<int>& arr1, vector<int>& arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < (int)arr1.size() && j < (int)arr2.size()) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) {  // e.g. arr1[i] <= arr2[j]
            i++;
        } else {
            j++;
        }
    }

    while (i < (int)arr1.size()) {  // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++;
    }

    while (j < (int)arr2.size()) {  // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++;
    }

    return ans;
}
