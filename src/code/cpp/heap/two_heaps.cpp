#include <functional>
#include <queue>
#include <vector>

using namespace std;


class MedianFinder {
private:
    priority_queue<int> low;  // lower half, as a max-heap
    priority_queue<int, vector<int>, greater<int>> high;  // upper half, as a min-heap

public:
    void addNum(int num) {
        low.push(num);
        high.push(low.top());  // move low's largest up so every low <= every high
        low.pop();

        if (high.size() > low.size()) {  // keep low the same size or one larger
            low.push(high.top());
            high.pop();
        }
    }

    double findMedian() {
        if (low.size() > high.size()) {
            return low.top();
        }
        return (low.top() + high.top()) / 2.0;
    }
};
