const fn = (matrix) => {
    const r = matrix.length
    const c = matrix[0].length

    const mainDiagonal = Array.from({ length: Math.min(r, c) }, (_, i) => matrix[i][i])
    const antiDiagonal = Array.from({ length: Math.min(r, c) }, (_, i) => matrix[i][c - 1 - i])

    const bySum = Array.from({ length: r + c - 1 }, () => []) // bySum[d]: anti-diagonal d, every cell with i + j === d
    for (let i = 0; i < r; i++) {
        for (let j = 0; j < c; j++) {
            bySum[i + j].push(matrix[i][j]) // group by i - j (offset by c - 1) for the other direction
        }
    }
}
