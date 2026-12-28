#include <queue>
#include <unordered_set>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& graph, int start, int target) {  // graph[node] = list of neighbors
    queue<int> que;
    que.push(start);
    unordered_set<int> seen = {start};  // mark when queued, not when popped, so nothing is queued twice
    int steps = 0;

    while (!que.empty()) {
        int level_size = que.size();  // every node at distance steps
        for (int i = 0; i < level_size; i++) {
            int node = que.front();
            que.pop();
            if (node == target) {
                return steps;
            }
            for (int neighbor : graph[node]) {
                if (!seen.count(neighbor)) {
                    seen.insert(neighbor);
                    que.push(neighbor);
                }
            }
        }
        steps++;
    }

    return -1;  // target unreachable
}
