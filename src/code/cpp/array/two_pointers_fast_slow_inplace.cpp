#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int write = 0;

    for (int read = 0; read < (int)arr.size(); read++) {
        if (KEEP_CONDITION) {
            // TODO: decide whether arr[read] stays
            arr[write] = arr[read];
            write++;
        }
    }

    return write;
}
