#include <deque>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    deque<int> window;  // indices; their values decrease front to back, so the front is the max
    vector<int> ans;

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!window.empty() && arr[window.back()] <= arr[i]) {  // >= for the window min
            window.pop_back();  // can't be the max while arr[i] is in the window
        }
        window.push_back(i);

        if (window.front() <= i - k) {
            window.pop_front();  // front index slid out of the window
        }

        if (i >= k - 1) {  // the first full window ends at index k - 1
            ans.push_back(arr[window.front()]);
        }
    }

    return ans;
}
