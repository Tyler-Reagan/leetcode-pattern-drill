import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int n) {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> path = new ArrayList<>();  // choices made so far

    backtrack(n, path, ans);
    return ans;
}

private void backtrack(int n, List<Integer> path, List<List<Integer>> ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == n
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int choice : CHOICES) {  // e.g. range 0..n-1
        if (!IS_VALID(choice)) {  // prune: this branch can't lead to an answer
            continue;
        }

        path.add(choice);  // TODO: also mark choice in any lookup sets
        backtrack(n, path, ans);
        path.remove(path.size() - 1);  // TODO: and unmark it
    }
}
