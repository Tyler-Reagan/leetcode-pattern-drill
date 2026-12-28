import java.util.ArrayList;
import java.util.List;
import java.util.PriorityQueue;


// graph.get(node) = [{neighbor, weight}, ...], undirected; returns edges as {parent, node, weight}
public List<int[]> prim(int n, List<List<int[]>> graph) {
    boolean[] inTree = new boolean[n];
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));  // {weight, node, parent}
    heap.offer(new int[]{0, 0, -1});  // grow the tree from node 0
    List<int[]> mst = new ArrayList<>();

    while (!heap.isEmpty()) {
        int[] top = heap.poll();
        int weight = top[0];
        int node = top[1];
        int parent = top[2];

        if (inTree[node]) {
            continue;  // already joined by a cheaper edge
        }

        inTree[node] = true;
        if (parent != -1) {
            mst.add(new int[]{parent, node, weight});
        }

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int edgeWeight = edge[1];
            if (!inTree[neighbor]) {
                heap.offer(new int[]{edgeWeight, neighbor, node});
            }
        }
    }

    return mst;
}
