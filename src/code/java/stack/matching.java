import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;


public boolean fn(String s) {
    Map<Character, Character> matching = Map.of(')', '(', ']', '[', '}', '{');
    Deque<Character> stack = new ArrayDeque<>();

    for (char ch : s.toCharArray()) {
        if (matching.containsKey(ch)) {
            // TODO: check saved state or matching top before popping
            if (stack.isEmpty() || !stack.peek().equals(matching.get(ch))) {
                return false;
            }
            stack.pop();
        } else {
            // TODO: push token (or val + extra state)
            stack.push(ch);
        }
    }

    return stack.isEmpty();
}
