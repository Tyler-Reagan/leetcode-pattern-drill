using namespace std;


void fn(int n, int k) {  // use unsigned for shifts that reach the sign bit
    int is_set = (n >> k) & 1;
    int set_k = n | (1 << k);
    int clear_k = n & ~(1 << k);
    int toggle_k = n ^ (1 << k);
    int lowest = n & -n;  // lowest set bit, as a value
    int drop_lowest = n & (n - 1);  // n with its lowest set bit removed
    int count = __builtin_popcount(n);  // set bits; std::popcount in C++20
    bool is_power_of_two = n > 0 && (n & (n - 1)) == 0;
}
