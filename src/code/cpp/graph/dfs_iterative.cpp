#include <stack>
#include <unordered_set>
#include <vector>

using namespace std;


vector<int> fn(vector<vector<int>>& graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    unordered_set<int> seen;
    vector<int> components;

    for (int start = 0; start < (int)graph.size(); start++) {  // each unseen node starts a new component
        if (seen.count(start)) {
            continue;
        }

        seen.insert(start);
        stack<int> stk;
        stk.push(start);
        int size = 0;  // TODO: or whatever each component reports

        while (!stk.empty()) {
            int node = stk.top();
            stk.pop();
            size++;
            for (int neighbor : graph[node]) {
                if (!seen.count(neighbor)) {
                    seen.insert(neighbor);
                    stk.push(neighbor);
                }
            }
        }

        components.push_back(size);
    }

    return components;  // size() = number of components, max element = largest
}
