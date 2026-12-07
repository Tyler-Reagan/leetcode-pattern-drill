#include <string>

using namespace std;


string fn(string s) {
    string parts;  // a std::string is mutable, so push_back is amortized O(1); no join needed

    for (char ch : s) {
        parts.push_back(ch);  // TODO: append whatever piece belongs in the output
    }

    return parts;
}
