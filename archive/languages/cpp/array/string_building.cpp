#include <string>

using namespace std;


string fn(string s) {
    string parts;  // std::string is mutable, so no join needed

    for (char ch : s) {
        parts.push_back(ch);  // TODO: append whatever piece belongs in the output
    }

    return parts;
}
