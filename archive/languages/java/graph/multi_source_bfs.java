import java.util.Arrays;
import java.util.LinkedList;
import java.util.Queue;


public int[][] fn(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    int[][] dist = new int[rows][cols];  // -1 = not reached yet
    Queue<int[]> queue = new LinkedList<>();
    int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    for (int r = 0; r < rows; r++) {  // every source starts at distance 0, all queued before the first pop
        Arrays.fill(dist[r], -1);
        for (int c = 0; c < cols; c++) {
            if (IS_SOURCE) {  // e.g. grid[r][c] == 2
                dist[r][c] = 0;
                queue.offer(new int[]{r, c});
            }
        }
    }

    while (!queue.isEmpty()) {
        int[] cell = queue.remove();
        int r = cell[0];
        int c = cell[1];
        for (int[] d : directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || dist[nr][nc] != -1) {
                continue;
            }
            if (CAN_ENTER) {  // e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1;
                queue.offer(new int[]{nr, nc});
            }
        }
    }

    return dist;
}
