import java.util.HashMap;
import java.util.Map;


public int fn(String s) {
    Map<Character, Integer> counts = new HashMap<>();  // char -> occurrences in s[left..right]
    int left = 0;
    int ans = 0;

    for (int right = 0; right < s.length(); right++) {
        char ch = s.charAt(right);
        counts.merge(ch, 1, Integer::sum);

        while (WINDOW_INVALID) {  // e.g. counts.get(ch) > 1 for no repeats
            counts.merge(s.charAt(left), -1, Integer::sum);
            left++;
        }

        ans = Math.max(ans, right - left + 1);
    }

    return ans;
}
