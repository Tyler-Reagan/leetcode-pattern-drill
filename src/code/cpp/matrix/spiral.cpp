#include <vector>

using namespace std;


vector<int> fn(vector<vector<int>>& matrix) {
    vector<int> ans;
    int top = 0;
    int bottom = matrix.size() - 1;
    int left = 0;
    int right = matrix[0].size() - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {  // along the top row
            ans.push_back(matrix[top][c]);
        }
        top++;

        for (int r = top; r <= bottom; r++) {  // down the right column
            ans.push_back(matrix[r][right]);
        }
        right--;

        if (top <= bottom) {  // a row is left
            for (int c = right; c >= left; c--) {  // back along the bottom row
                ans.push_back(matrix[bottom][c]);
            }
            bottom--;
        }

        if (left <= right) {  // a column is left
            for (int r = bottom; r >= top; r--) {  // up the left column
                ans.push_back(matrix[r][left]);
            }
            left++;
        }
    }

    return ans;
}
