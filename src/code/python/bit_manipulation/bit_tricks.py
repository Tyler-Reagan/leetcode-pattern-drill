def fn(n, k):
    is_set = (n >> k) & 1  # test bit k
    set_k = n | (1 << k)  # set bit k
    clear_k = n & ~(1 << k)  # clear bit k
    toggle_k = n ^ (1 << k)  # toggle bit k
    lowest = n & -n  # lowest set bit, as a value
    drop_lowest = n & (n - 1)  # n with its lowest set bit removed
    count = bin(n).count('1')  # set bits; n.bit_count() in Python 3.10+
    is_power_of_two = n > 0 and n & (n - 1) == 0
