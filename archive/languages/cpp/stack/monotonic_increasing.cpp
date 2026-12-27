#include <stack>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    stack<int> stk;  // indices; their values increase from bottom to top
    vector<int> ans(arr.size(), -1);  // ans[i] = next smaller value after arr[i], or -1

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!stk.empty() && arr[stk.top()] > arr[i]) {
            ans[stk.top()] = arr[i];  // TODO: arr[i] is the first smaller value after the popped index
            stk.pop();
        }
        stk.push(i);
    }

    return ans;
}
