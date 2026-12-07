const fn = (matrix) => {
    const ans = []
    let top = 0
    let bottom = matrix.length - 1
    let left = 0
    let right = matrix[0].length - 1

    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) { // along the top row
            ans.push(matrix[top][c])
        }
        top += 1

        for (let r = top; r <= bottom; r++) { // down the right column
            ans.push(matrix[r][right])
        }
        right -= 1

        if (top <= bottom) { // a row is left
            for (let c = right; c >= left; c--) { // back along the bottom row
                ans.push(matrix[bottom][c])
            }
            bottom -= 1
        }

        if (left <= right) { // a column is left
            for (let r = bottom; r >= top; r--) { // up the left column
                ans.push(matrix[r][left])
            }
            left += 1
        }
    }

    return ans
}
