#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int write = 0;  // arr[:write] holds the elements kept so far

    for (int read = 0; read < (int)arr.size(); read++) {
        if (KEEP) {  // e.g. arr[read] != 0
            arr[write] = arr[read];
            write++;
        }
    }

    return write;  // new length
}
