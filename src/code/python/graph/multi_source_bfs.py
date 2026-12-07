from collections import deque


def fn(grid):
    rows, cols = len(grid), len(grid[0])
    dist = [[-1] * cols for _ in range(rows)]  # -1 = not reached yet
    queue = deque()

    for r in range(rows):  # every source starts at distance 0, all queued before the first pop
        for c in range(cols):
            if IS_SOURCE:  # e.g. grid[r][c] == 2
                dist[r][c] = 0
                queue.append((r, c))

    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= nr < rows and 0 <= nc < cols) or dist[nr][nc] != -1:
                continue
            if CAN_ENTER:  # e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))

    return dist
