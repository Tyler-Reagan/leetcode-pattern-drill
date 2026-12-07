#include <climits>
#include <tuple>
#include <vector>

using namespace std;


// edges = {(u, v, weight), ...}; returns an empty vector (not an optional) when there is a negative cycle
vector<int> bellman_ford(int n, vector<tuple<int, int, int>>& edges, int source) {
    const int INF = INT_MAX;
    vector<int> dist(n, INF);
    dist[source] = 0;

    for (int i = 0; i < n - 1; i++) {  // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        vector<int> prev = dist;  // read last round's values so each round adds at most one edge
        for (auto& [u, v, weight] : edges) {
            // != INF guard: unlike Python's inf + weight, INT_MAX + weight would overflow
            if (prev[u] != INF && prev[u] + weight < dist[v]) {
                dist[v] = prev[u] + weight;
            }
        }
    }

    for (auto& [u, v, weight] : edges) {
        if (dist[u] != INF && dist[u] + weight < dist[v]) {  // same overflow guard
            return {};  // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist;
}
