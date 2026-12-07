import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;


// graph.get(node) = [{neighbor, weight}, ...], weights >= 0
public int[] dijkstra(List<List<int[]>> graph, int source) {
    final int INF = Integer.MAX_VALUE;
    int[] dist = new int[graph.size()];
    Arrays.fill(dist, INF);
    dist[source] = 0;

    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));  // {distance, node}
    heap.offer(new int[]{0, source});

    while (!heap.isEmpty()) {
        int[] top = heap.poll();
        int d = top[0];
        int node = top[1];

        if (d > dist[node]) {
            continue;  // stale entry: node was already reached by a shorter path
        }

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int weight = edge[1];

            // d is always finite here (only reached nodes are queued), so d + weight can't hit INF
            if (d + weight < dist[neighbor]) {
                dist[neighbor] = d + weight;
                heap.offer(new int[]{dist[neighbor], neighbor});
            }
        }
    }

    return dist;
}
