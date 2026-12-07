def fn(matrix):
    ans = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        for c in range(left, right + 1):  # along the top row
            ans.append(matrix[top][c])
        top += 1

        for r in range(top, bottom + 1):  # down the right column
            ans.append(matrix[r][right])
        right -= 1

        if top <= bottom:  # a row is left
            for c in range(right, left - 1, -1):  # back along the bottom row
                ans.append(matrix[bottom][c])
            bottom -= 1

        if left <= right:  # a column is left
            for r in range(bottom, top - 1, -1):  # up the left column
                ans.append(matrix[r][left])
            left += 1

    return ans
