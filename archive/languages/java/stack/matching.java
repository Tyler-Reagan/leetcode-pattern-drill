import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;


public boolean fn(String s) {
    Map<Character, Character> matching = Map.of(')', '(', ']', '[', '}', '{');
    Deque<Character> stack = new ArrayDeque<>();

    for (char ch : s.toCharArray()) {
        if (matching.containsKey(ch)) {
            if (stack.isEmpty() || !stack.peek().equals(matching.get(ch))) {
                return false;
            }
            stack.pop();
        } else {
            stack.push(ch);
        }
    }

    return stack.isEmpty();
}
