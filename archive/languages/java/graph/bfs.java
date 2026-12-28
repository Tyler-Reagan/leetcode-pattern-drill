import java.util.HashSet;
import java.util.LinkedList;
import java.util.Queue;
import java.util.Set;


public int fn(int[][] graph, int start, int target) {  // graph[node] = list of neighbors
    Queue<Integer> queue = new LinkedList<>();
    queue.add(start);
    Set<Integer> seen = new HashSet<>();
    seen.add(start);  // mark when queued, not when popped, so nothing is queued twice
    int steps = 0;

    while (!queue.isEmpty()) {
        int levelSize = queue.size();  // every node at distance steps
        for (int i = 0; i < levelSize; i++) {
            int node = queue.remove();
            if (node == target) {
                return steps;
            }
            for (int neighbor : graph[node]) {
                if (!seen.contains(neighbor)) {
                    seen.add(neighbor);
                    queue.add(neighbor);
                }
            }
        }
        steps++;
    }

    return -1;  // target unreachable
}
