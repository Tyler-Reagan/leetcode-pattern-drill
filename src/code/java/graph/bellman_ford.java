import java.util.Arrays;
import java.util.List;


// edges = [{u, v, weight}, ...]; returns null on a negative cycle
public int[] bellmanFord(int n, List<int[]> edges, int source) {
    final int INF = Integer.MAX_VALUE;
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    dist[source] = 0;

    // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
    for (int round = 0; round < n - 1; round++) {
        int[] prev = dist.clone();  // read last round's values so each round adds at most one edge
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int weight = edge[2];

            // != INF guard: INF + weight would overflow (Python's inf + x stays inf)
            if (prev[u] != INF && prev[u] + weight < dist[v]) {
                dist[v] = prev[u] + weight;
            }
        }
    }

    for (int[] edge : edges) {
        int u = edge[0];
        int v = edge[1];
        int weight = edge[2];

        if (dist[u] != INF && dist[u] + weight < dist[v]) {
            return null;  // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist;
}
