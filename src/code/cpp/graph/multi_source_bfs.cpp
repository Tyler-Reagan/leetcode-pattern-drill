#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<vector<int>> fn(vector<vector<int>>& grid) {
    int rows = grid.size();
    int cols = grid[0].size();
    vector<vector<int>> dist(rows, vector<int>(cols, -1));  // -1 = not reached yet
    queue<pair<int, int>> que;

    for (int r = 0; r < rows; r++) {  // every source starts at distance 0, all queued before the first pop
        for (int c = 0; c < cols; c++) {
            if (IS_SOURCE) {  // e.g. grid[r][c] == 2
                dist[r][c] = 0;
                que.push({r, c});
            }
        }
    }

    int directions[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    while (!que.empty()) {
        auto [r, c] = que.front();
        que.pop();
        for (auto& d : directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (!(0 <= nr && nr < rows && 0 <= nc && nc < cols) || dist[nr][nc] != -1) {
                continue;
            }
            if (CAN_ENTER) {  // e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1;
                que.push({nr, nc});
            }
        }
    }

    return dist;
}
