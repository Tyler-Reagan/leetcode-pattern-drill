#include <functional>
#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;  // min-heap of the k best so far; heap.top() is the weakest of them

    for (int num : arr) {
        heap.push({PRIORITY, num});  // e.g. num, a frequency, or -distance
        if ((int)heap.size() > k) {
            heap.pop();  // drop the weakest so k remain
        }
    }

    vector<int> ans;
    while (!heap.empty()) {
        ans.push_back(heap.top().second);
        heap.pop();
    }
    return ans;
}
