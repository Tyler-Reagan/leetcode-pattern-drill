import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;


public List<Integer> fn(int[][] graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    Set<Integer> seen = new HashSet<>();
    List<Integer> components = new ArrayList<>();

    for (int start = 0; start < graph.length; start++) {  // each unseen node starts a new component
        if (!seen.contains(start)) {
            seen.add(start);
            components.add(dfs(start, graph, seen));
        }
    }

    return components;  // size() = number of components, max = largest
}

// returns the size of node's component
private int dfs(int node, int[][] graph, Set<Integer> seen) {
    int size = 1;  // TODO: or whatever each component reports
    for (int neighbor : graph[node]) {
        if (!seen.contains(neighbor)) {
            seen.add(neighbor);
            size += dfs(neighbor, graph, seen);
        }
    }
    return size;
}
