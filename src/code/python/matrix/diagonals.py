def fn(matrix: list[list[int]]):
    r = len(matrix)
    c = len(matrix[0])

    main_diagonal = [matrix[i][i] for i in range(min(r, c))]
    anti_diagonal = [matrix[i][c - 1 - i] for i in range(min(r, c))]

    by_sum = [[] for _ in range(r + c - 1)]  # by_sum[d]: anti-diagonal d, every cell with i + j == d
    for i in range(r):
        for j in range(c):
            by_sum[i + j].append(matrix[i][j])  # group by i - j (offset by c - 1) for the other direction
