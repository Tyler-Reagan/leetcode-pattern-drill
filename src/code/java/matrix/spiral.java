import java.util.ArrayList;
import java.util.List;


public List<Integer> fn(int[][] matrix) {
    List<Integer> ans = new ArrayList<>();
    int top = 0;
    int bottom = matrix.length - 1;
    int left = 0;
    int right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {  // along the top row
            ans.add(matrix[top][c]);
        }
        top++;

        for (int r = top; r <= bottom; r++) {  // down the right column
            ans.add(matrix[r][right]);
        }
        right--;

        if (top <= bottom) {  // a row is left
            for (int c = right; c >= left; c--) {  // back along the bottom row
                ans.add(matrix[bottom][c]);
            }
            bottom--;
        }

        if (left <= right) {  // a column is left
            for (int r = bottom; r >= top; r--) {  // up the left column
                ans.add(matrix[r][left]);
            }
            left++;
        }
    }

    return ans;
}
