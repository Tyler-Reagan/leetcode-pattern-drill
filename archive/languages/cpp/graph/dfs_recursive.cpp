#include <unordered_set>
#include <vector>

using namespace std;


int dfs(int node, vector<vector<int>>& graph, unordered_set<int>& seen) {  // returns the size of node's component
    int size = 1;  // TODO: or whatever each component reports
    for (int neighbor : graph[node]) {
        if (!seen.count(neighbor)) {
            seen.insert(neighbor);
            size += dfs(neighbor, graph, seen);
        }
    }
    return size;
}

vector<int> fn(vector<vector<int>>& graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    unordered_set<int> seen;
    vector<int> components;

    for (int start = 0; start < (int)graph.size(); start++) {  // each unseen node starts a new component
        if (!seen.count(start)) {
            seen.insert(start);
            components.push_back(dfs(start, graph, seen));
        }
    }

    return components;  // size() = number of components, max element = largest
}
