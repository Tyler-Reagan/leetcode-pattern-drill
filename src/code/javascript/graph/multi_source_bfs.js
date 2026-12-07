const fn = (grid) => {
    const rows = grid.length
    const cols = grid[0].length
    const dist = Array.from({ length: rows }, () => new Array(cols).fill(-1)) // -1 = not reached yet
    const queue = []
    let head = 0 // queue[head..] is what's still waiting

    for (let r = 0; r < rows; r++) { // every source starts at distance 0, all queued before the first pop
        for (let c = 0; c < cols; c++) {
            if (IS_SOURCE) { // e.g. grid[r][c] === 2
                dist[r][c] = 0
                queue.push([r, c])
            }
        }
    }

    while (head < queue.length) {
        const [r, c] = queue[head++]
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            if (!(nr >= 0 && nr < rows && nc >= 0 && nc < cols) || dist[nr][nc] !== -1) {
                continue
            }
            if (CAN_ENTER) { // e.g. grid[nr][nc] === 1
                dist[nr][nc] = dist[r][c] + 1
                queue.push([nr, nc])
            }
        }
    }

    return dist
}
