#include <algorithm>
#include <vector>

using namespace std;


void fn(vector<vector<int>>& matrix) {
    int r = matrix.size();
    int c = matrix[0].size();

    vector<int> main_diagonal;
    vector<int> anti_diagonal;

    for (int i = 0; i < min(r, c); ++i) {
        main_diagonal.push_back(matrix[i][i]);
        anti_diagonal.push_back(matrix[i][c - i - 1]);
    }

    vector<vector<int>> by_sum(r + c - 1);  // by_sum[d]: anti-diagonal d, every cell with i + j == d
    for (int i = 0; i < r; ++i) {
        for (int j = 0; j < c; ++j) {
            by_sum[i + j].push_back(matrix[i][j]);  // group by i - j (offset by c - 1) for the other direction
        }
    }
}
