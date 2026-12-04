#include <deque>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    deque<int> dq;
    vector<int> ans;

    for (int i = 0; i < (int)arr.size(); i++) {
        // TODO: flip <= to >= for sliding window minimum
        while (!dq.empty() && arr[dq.back()] <= arr[i]) {
            dq.pop_back();
        }
        dq.push_back(i);

        if (dq.front() <= i - k) {
            dq.pop_front();
        }

        if (i >= k - 1) {
            ans.push_back(arr[dq.front()]);
        }
    }

    return ans;
}
