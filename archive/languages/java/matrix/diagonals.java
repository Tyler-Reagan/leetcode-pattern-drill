import java.util.ArrayList;
import java.util.List;


public void fn(List<List<Integer>> matrix) {
    List<Integer> mainDiagonal = new ArrayList<>();
    List<Integer> antiDiagonal = new ArrayList<>();
    int r = matrix.size();
    int c = matrix.get(0).size();

    for (int i = 0; i < Math.min(r, c); i++) {
        mainDiagonal.add(matrix.get(i).get(i));
    }

    for (int i = 0; i < Math.min(r, c); i++) {
        antiDiagonal.add(matrix.get(i).get(c - 1 - i));
    }

    List<List<Integer>> bySum = new ArrayList<>();  // bySum.get(d): anti-diagonal d, every cell with i + j == d
    for (int d = 0; d < r + c - 1; d++) {
        bySum.add(new ArrayList<>());
    }
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            bySum.get(i + j).add(matrix.get(i).get(j));  // group by i - j (offset by c - 1) for the other direction
        }
    }
}
