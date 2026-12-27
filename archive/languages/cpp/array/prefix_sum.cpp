#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    vector<int> prefix(arr.size() + 1, 0);  // prefix[i] = sum of arr[:i]

    for (int i = 0; i < (int)arr.size(); i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix;
}
