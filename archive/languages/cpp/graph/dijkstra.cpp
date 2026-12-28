#include <climits>
#include <functional>
#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<int> dijkstra(vector<vector<pair<int, int>>>& graph, int source) {  // graph[node] = {(neighbor, weight), ...}, weights >= 0
    vector<int> dist(graph.size(), INT_MAX);
    dist[source] = 0;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    heap.push({0, source});

    while (!heap.empty()) {
        auto [d, node] = heap.top();
        heap.pop();

        if (d > dist[node]) {
            continue;  // stale entry: node was already reached by a shorter path
        }

        for (auto [neighbor, weight] : graph[node]) {
            if (d + weight < dist[neighbor]) {  // d is always finite here, so no overflow
                dist[neighbor] = d + weight;
                heap.push({dist[neighbor], neighbor});
            }
        }
    }

    return dist;
}
