#include <stack>
#include <string>
#include <unordered_map>

using namespace std;


bool fn(const string& s) {
    unordered_map<char, char> matching = {{')', '('}, {']', '['}, {'}', '{'}};
    stack<char> st;

    for (char ch : s) {
        if (matching.count(ch)) {
            if (st.empty() || st.top() != matching[ch]) {
                return false;
            }
            st.pop();
        } else {
            st.push(ch);
        }
    }

    return st.empty();
}
