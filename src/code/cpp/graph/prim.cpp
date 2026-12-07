#include <functional>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> prim(int n, vector<vector<pair<int, int>>>& graph) {  // graph[node] = {(neighbor, weight), ...}, undirected
    vector<bool> in_tree(n, false);
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<tuple<int, int, int>>> heap;
    heap.push({0, 0, -1});  // (weight, node, parent); grow the tree from node 0
    vector<tuple<int, int, int>> mst;

    while (!heap.empty()) {
        auto [weight, node, parent] = heap.top();
        heap.pop();

        if (in_tree[node]) {
            continue;  // already joined by a cheaper edge
        }

        in_tree[node] = true;
        if (parent != -1) {
            mst.emplace_back(parent, node, weight);
        }

        for (auto [neighbor, edge_weight] : graph[node]) {
            if (!in_tree[neighbor]) {
                heap.push({edge_weight, neighbor, node});
            }
        }
    }

    return mst;
}
