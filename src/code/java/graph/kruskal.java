import java.util.ArrayList;
import java.util.List;


// edges = [{u, v, weight}, ...]
public List<int[]> kruskal(int n, List<int[]> edges) {
    UnionFind uf = new UnionFind(n);
    List<int[]> mst = new ArrayList<>();

    List<int[]> sorted = new ArrayList<>(edges);
    sorted.sort((a, b) -> Integer.compare(a[2], b[2]));  // cheapest first

    for (int[] edge : sorted) {
        int u = edge[0];
        int v = edge[1];

        if (!uf.connected(u, v)) {  // skip edges that would close a cycle
            uf.union(u, v);
            mst.add(edge);
        }
    }

    return mst;
}
