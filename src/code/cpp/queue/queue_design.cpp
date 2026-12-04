#include <queue>

using namespace std;


class RollingQueue {
private:
    int window;
    queue<int> que;

public:
    RollingQueue(int window) : window(window) {}

    int push(int timestamp) {
        que.push(timestamp);

        // TODO: adjust eviction rule (time span vs fixed capacity)
        while (!que.empty() && que.front() < timestamp - window) {
            que.pop();
        }

        return que.size();
    }
};
