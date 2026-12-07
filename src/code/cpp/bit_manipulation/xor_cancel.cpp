#include <vector>

using namespace std;


int fn(vector<int>& nums) {
    int ans = 0;  // missing number in 0..n: start at nums.size() and XOR in every index i too

    for (int num : nums) {
        ans ^= num;  // x ^ x = 0 and x ^ 0 = x, so every pair cancels
    }

    return ans;  // the value without a partner
}
