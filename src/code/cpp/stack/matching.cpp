#include <stack>
#include <string>
#include <unordered_map>

using namespace std;


bool fn(const string& s) {
    unordered_map<char, char> matching = {{')', '('}, {']', '['}, {'}', '{'}};
    stack<char> st;

    for (char ch : s) {
        if (matching.count(ch)) {
            // TODO: check saved state or matching top before popping
            if (st.empty() || st.top() != matching[ch]) {
                return false;
            }
            st.pop();
        } else {
            // TODO: push token (or {val, extra_state} pair)
            st.push(ch);
        }
    }

    return st.empty();
}
