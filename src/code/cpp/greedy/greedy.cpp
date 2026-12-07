#include <algorithm>
#include <vector>

using namespace std;


bool fn(vector<int>& nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;  // farthest index reachable so far

    for (int i = 0; i < (int)nums.size(); i++) {
        int jump = nums[i];
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = max(farthest, i + jump);
    }

    return true;
}
