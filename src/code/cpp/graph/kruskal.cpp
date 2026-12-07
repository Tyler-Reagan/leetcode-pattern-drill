#include <algorithm>
#include <tuple>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> kruskal(int n, vector<tuple<int, int, int>>& edges) {  // edges = {(u, v, weight), ...}
    UnionFind uf(n);
    vector<tuple<int, int, int>> mst;

    vector<tuple<int, int, int>> sorted_edges = edges;  // sort a copy, like Python's sorted()
    sort(sorted_edges.begin(), sorted_edges.end(), [](const auto& a, const auto& b) {
        return get<2>(a) < get<2>(b);  // cheapest first
    });

    for (auto& [u, v, weight] : sorted_edges) {
        if (!uf.connected(u, v)) {  // skip edges that would close a cycle
            uf.unionSets(u, v);
            mst.emplace_back(u, v, weight);
        }
    }

    return mst;
}
