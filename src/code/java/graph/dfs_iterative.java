import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.Stack;


public List<Integer> fn(int[][] graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    Set<Integer> seen = new HashSet<>();
    List<Integer> components = new ArrayList<>();

    for (int start = 0; start < graph.length; start++) {  // each unseen node starts a new component
        if (seen.contains(start)) {
            continue;
        }

        seen.add(start);
        Stack<Integer> stack = new Stack<>();
        stack.push(start);
        int size = 0;  // TODO: or whatever each component reports

        while (!stack.isEmpty()) {
            int node = stack.pop();
            size++;
            for (int neighbor : graph[node]) {
                if (!seen.contains(neighbor)) {
                    seen.add(neighbor);
                    stack.push(neighbor);
                }
            }
        }

        components.add(size);
    }

    return components;  // size() = number of components, max = largest
}
