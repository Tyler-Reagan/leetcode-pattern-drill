#include <queue>
#include <vector>

using namespace std;


vector<int> topological_sort(int n, vector<vector<int>>& graph) {  // graph[node] = nodes it points to
    vector<int> indegree(n, 0);  // edges coming into each node
    for (int node = 0; node < n; node++) {
        for (int neighbor : graph[node]) {
            indegree[neighbor]++;
        }
    }

    queue<int> que;
    for (int node = 0; node < n; node++) {
        if (indegree[node] == 0) {
            que.push(node);
        }
    }
    vector<int> order;

    while (!que.empty()) {
        int node = que.front();
        que.pop();
        order.push_back(node);

        for (int neighbor : graph[node]) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) {  // everything pointing at it is already placed
                que.push(neighbor);
            }
        }
    }

    return (int)order.size() == n ? order : vector<int>();  // shorter means a cycle blocked some nodes
}
