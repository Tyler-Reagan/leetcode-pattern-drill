import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;


// graph.get(node) = nodes it points to
public static List<Integer> topologicalSort(int n, List<List<Integer>> graph) {
    int[] indegree = new int[n];  // edges coming into each node
    for (int node = 0; node < n; node++) {
        for (int neighbor : graph.get(node)) {
            indegree[neighbor]++;
        }
    }

    Queue<Integer> queue = new LinkedList<>();
    for (int node = 0; node < n; node++) {
        if (indegree[node] == 0) {
            queue.offer(node);
        }
    }
    List<Integer> order = new ArrayList<>();

    while (!queue.isEmpty()) {
        int node = queue.poll();
        order.add(node);

        for (int neighbor : graph.get(node)) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) {  // everything pointing at it is already placed
                queue.offer(neighbor);
            }
        }
    }

    return order.size() == n ? order : new ArrayList<>();  // shorter means a cycle blocked some nodes
}
