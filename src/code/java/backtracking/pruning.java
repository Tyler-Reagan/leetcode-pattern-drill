import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] candidates) {
    List<List<Integer>> ans = new ArrayList<>();
    backtrack(new ArrayList<>(), INITIAL_STATE, candidates, ans);
    return ans;
}

private void backtrack(
    List<Integer> curr, STATE state, int[] candidates, List<List<Integer>> ans
) {
    if (BASE_CASE) {
        ans.add(new ArrayList<>(curr));
        return;
    }

    for (int choice : candidates) {
        if (!isValid(choice, state)) {
            continue;
        }

        // TODO: apply choice to curr and state
        curr.add(choice);
        backtrack(curr, state, candidates, ans);
        // TODO: undo choice from curr and state
        curr.remove(curr.size() - 1);
    }
}
