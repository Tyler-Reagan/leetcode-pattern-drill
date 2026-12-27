#include <vector>
#include <unordered_map>

using namespace std;


int fn(vector<int>& arr, int k) {
    unordered_map<int, int> prefix_counts;  // prefix sum -> how many times seen
    prefix_counts[0] = 1;  // the empty prefix
    int prefix = 0;
    int ans = 0;

    for (int num : arr) {
        prefix += num;  // TODO: or whatever running value the problem uses
        ans += prefix_counts[prefix - k];  // subarrays ending here that sum to k
        prefix_counts[prefix]++;
    }

    return ans;
}
