const s=`def fn(nums):
    ans = []
    path = []  # choices made so far

    def backtrack(start):
        if IS_COMPLETE:  # e.g. len(path) == k; for subsets, record every path and skip the return
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(start, len(nums)):
            path.append(nums[i])  # choose
            backtrack(i + 1)  # explore; pass i to allow reuse, or loop from 0 with a used set for permutations
            path.pop()  # un-choose

    backtrack(0)
    return ans
`,o=`const fn = (nums) => {
    const ans = []
    const path = [] // choices made so far

    const backtrack = (start) => {
        if (IS_COMPLETE) { // e.g. path.length === k; for subsets, record every path and skip the return
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (let i = start; i < nums.length; i++) {
            path.push(nums[i]) // choose
            backtrack(i + 1) // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
            path.pop() // un-choose
        }
    }

    backtrack(0)
    return ans
}
`,a=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> path = new ArrayList<>();  // choices made so far

    backtrack(0, nums, path, ans);
    return ans;
}

private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == k; for subsets, record every path and skip the return
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int i = start; i < nums.length; i++) {
        path.add(nums[i]);  // choose
        backtrack(i + 1, nums, path, ans);  // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
        path.remove(path.size() - 1);  // un-choose
    }
}
`,l=`#include <vector>

using namespace std;


void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == k; for subsets, record every path and skip the return
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int i = start; i < (int)nums.size(); i++) {
        path.push_back(nums[i]);  // choose
        backtrack(i + 1, nums, path, ans);  // explore; pass i to allow reuse, or loop from 0 with a used set for permutations
        path.pop_back();  // un-choose
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;  // choices made so far

    backtrack(0, nums, path, ans);
    return ans;
}
`,c=`def fn(nums):
    nums.sort()  # equal values sit next to each other
    ans = []
    path = []

    def backtrack(start):
        ans.append(path[:])  # subsets: every path is an answer

        for i in range(start, len(nums)):
            if i > start and nums[i] == nums[i - 1]:
                continue  # this value was already tried at this level
            path.append(nums[i])
            backtrack(i + 1)
            path.pop()

    backtrack(0)
    return ans  # permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] and not used[i - 1]
`,d=`const fn = (nums) => {
    nums.sort((a, b) => a - b) // equal values sit next to each other
    const ans = []
    const path = []

    const backtrack = (start) => {
        ans.push([...path]) // subsets: every path is an answer

        for (let i = start; i < nums.length; i++) {
            if (i > start && nums[i] === nums[i - 1]) {
                continue // this value was already tried at this level
            }
            path.push(nums[i])
            backtrack(i + 1)
            path.pop()
        }
    }

    backtrack(0)
    return ans // permutations: loop from 0 with used[], and skip when nums[i] === nums[i - 1] && !used[i - 1]
}
`,u=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    Arrays.sort(nums);  // equal values sit next to each other
    List<List<Integer>> ans = new ArrayList<>();

    backtrack(0, nums, new ArrayList<>(), ans);
    return ans;  // permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] && !used[i - 1]
}

private void backtrack(int start, int[] nums, List<Integer> path, List<List<Integer>> ans) {
    ans.add(new ArrayList<>(path));  // subsets: every path is an answer

    for (int i = start; i < nums.length; i++) {
        if (i > start && nums[i] == nums[i - 1]) {
            continue;  // this value was already tried at this level
        }
        path.add(nums[i]);
        backtrack(i + 1, nums, path, ans);
        path.remove(path.size() - 1);
    }
}
`,h=`#include <algorithm>
#include <vector>

using namespace std;


void backtrack(int start, vector<int>& nums, vector<int>& path, vector<vector<int>>& ans) {
    ans.push_back(path);  // subsets: every path is an answer

    for (int i = start; i < (int)nums.size(); i++) {
        if (i > start && nums[i] == nums[i - 1]) {
            continue;  // this value was already tried at this level
        }
        path.push_back(nums[i]);
        backtrack(i + 1, nums, path, ans);
        path.pop_back();
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    sort(nums.begin(), nums.end());  // equal values sit next to each other
    vector<vector<int>> ans;
    vector<int> path;

    backtrack(0, nums, path, ans);
    return ans;  // permutations: loop from 0 with used[], and skip when nums[i] == nums[i - 1] && !used[i - 1]
}
`,f=`def fn(nums):
    ans = []
    path = []
    used = [False] * len(nums)  # used[i]: nums[i] is already in path

    def backtrack():
        if len(path) == len(nums):
            ans.append(path[:])  # copy: path keeps changing
            return

        for i in range(len(nums)):  # any unused item can go next, so always loop from 0
            if used[i]:
                continue
            used[i] = True
            path.append(nums[i])
            backtrack()
            path.pop()
            used[i] = False

    backtrack()
    return ans
`,p=`const fn = (nums) => {
    const ans = []
    const path = []
    const used = new Array(nums.length).fill(false) // used[i]: nums[i] is already in path

    const backtrack = () => {
        if (path.length === nums.length) {
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (let i = 0; i < nums.length; i++) { // any unused item can go next, so always loop from 0
            if (used[i]) {
                continue
            }
            used[i] = true
            path.push(nums[i])
            backtrack()
            path.pop()
            used[i] = false
        }
    }

    backtrack()
    return ans
}
`,g=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    List<List<Integer>> ans = new ArrayList<>();
    boolean[] used = new boolean[nums.length];  // used[i]: nums[i] is already in path

    backtrack(nums, used, new ArrayList<>(), ans);
    return ans;
}

private void backtrack(int[] nums, boolean[] used, List<Integer> path, List<List<Integer>> ans) {
    if (path.size() == nums.length) {
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int i = 0; i < nums.length; i++) {  // any unused item can go next, so always loop from 0
        if (used[i]) {
            continue;
        }
        used[i] = true;
        path.add(nums[i]);
        backtrack(nums, used, path, ans);
        path.remove(path.size() - 1);
        used[i] = false;
    }
}
`,m=`#include <vector>

using namespace std;


void backtrack(vector<int>& nums, vector<bool>& used, vector<int>& path, vector<vector<int>>& ans) {
    if (path.size() == nums.size()) {
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int i = 0; i < (int)nums.size(); i++) {  // any unused item can go next, so always loop from 0
        if (used[i]) {
            continue;
        }
        used[i] = true;
        path.push_back(nums[i]);
        backtrack(nums, used, path, ans);
        path.pop_back();
        used[i] = false;
    }
}

vector<vector<int>> fn(vector<int>& nums) {
    vector<vector<int>> ans;
    vector<int> path;
    vector<bool> used(nums.size(), false);  // used[i]: nums[i] is already in path

    backtrack(nums, used, path, ans);
    return ans;
}
`,w=`def fn(n):
    ans = []
    path = []  # choices made so far

    def backtrack():
        if IS_COMPLETE:  # e.g. len(path) == n
            ans.append(path[:])  # copy: path keeps changing
            return

        for choice in CHOICES:  # e.g. range(n)
            if not IS_VALID(choice):  # prune: this branch can't lead to an answer
                continue

            path.append(choice)  # TODO: also mark choice in any lookup sets
            backtrack()
            path.pop()  # TODO: and unmark it

    backtrack()
    return ans
`,b=`const fn = (n) => {
    const ans = []
    const path = [] // choices made so far

    const backtrack = () => {
        if (IS_COMPLETE) { // e.g. path.length === n
            ans.push([...path]) // copy: path keeps changing
            return
        }

        for (const choice of CHOICES) { // e.g. Array(n).keys()
            if (!IS_VALID(choice)) { // prune: this branch can't lead to an answer
                continue
            }

            path.push(choice) // TODO: also mark choice in any lookup sets
            backtrack()
            path.pop() // TODO: and unmark it
        }
    }

    backtrack()
    return ans
}
`,v=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int n) {
    List<List<Integer>> ans = new ArrayList<>();
    List<Integer> path = new ArrayList<>();  // choices made so far

    backtrack(n, path, ans);
    return ans;
}

private void backtrack(int n, List<Integer> path, List<List<Integer>> ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == n
        ans.add(new ArrayList<>(path));  // copy: path keeps changing
        return;
    }

    for (int choice : CHOICES) {  // e.g. range 0..n-1
        if (!IS_VALID(choice)) {  // prune: this branch can't lead to an answer
            continue;
        }

        path.add(choice);  // TODO: also mark choice in any lookup sets
        backtrack(n, path, ans);
        path.remove(path.size() - 1);  // TODO: and unmark it
    }
}
`,k=`#include <vector>

using namespace std;


void backtrack(int n, vector<int>& path, vector<vector<int>>& ans) {
    if (IS_COMPLETE) {  // e.g. path.size() == n
        ans.push_back(path);  // copy: path keeps changing
        return;
    }

    for (int choice : CHOICES) {  // e.g. 0..n-1
        if (!IS_VALID(choice)) {  // prune: this branch can't lead to an answer
            continue;
        }

        path.push_back(choice);  // TODO: also mark choice in any lookup sets
        backtrack(n, path, ans);
        path.pop_back();  // TODO: and unmark it
    }
}

vector<vector<int>> fn(int n) {
    vector<vector<int>> ans;
    vector<int> path;  // choices made so far

    backtrack(n, path, ans);
    return ans;
}
`,x=`def fn(arr, target):
    left = 0
    right = len(arr) - 1

    while left <= right:  # [left, right] still unsearched
        mid = (left + right) // 2

        if arr[mid] == target:
            return mid
        if arr[mid] < target:
            left = mid + 1
        else:
            right = mid - 1

    return -1  # not found; left is where target would be inserted
`,y=`const fn = (arr, target) => {
    let left = 0
    let right = arr.length - 1

    while (left <= right) { // [left, right] still unsearched
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] === target) {
            return mid
        }
        if (arr[mid] < target) {
            left = mid + 1
        } else {
            right = mid - 1
        }
    }

    return -1 // not found; left is where target would be inserted
}
`,_=`public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length - 1;

    while (left <= right) {  // [left, right] still unsearched
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;  // not found; left is where target would be inserted
}
`,L=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    int left = 0;
    int right = (int)arr.size() - 1;

    while (left <= right) {  // [left, right] still unsearched
        int mid = left + (right - left) / 2;

        if (arr[mid] == target) {
            return mid;
        }
        if (arr[mid] < target) {
            left = mid + 1;
        } else {
            right = mid - 1;
        }
    }

    return -1;  // not found; left is where target would be inserted
}
`,S=`def fn(arr):
    def works(x):  # as x grows: True, ..., True, False, ..., False
        return WORKS  # e.g. can the balls be placed at least x apart?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            left = mid + 1  # mid works; look for something larger
        else:
            right = mid - 1

    return right  # largest x that works
`,A=`const fn = (arr) => {
    const works = (x) => { // as x grows: true, ..., true, false, ..., false
        return WORKS // e.g. can the balls be placed at least x apart?
    }

    let left = SMALLEST_POSSIBLE
    let right = LARGEST_POSSIBLE

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (works(mid)) {
            left = mid + 1 // mid works; look for something larger
        } else {
            right = mid - 1
        }
    }

    return right // largest x that works
}
`,T=`public int fn(int[] arr) {
    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(arr, mid)) {
            left = mid + 1;  // mid works; look for something larger
        } else {
            right = mid - 1;
        }
    }

    return right;  // largest x that works
}

// as x grows: true, ..., true, false, ..., false
private boolean works(int[] arr, int x) {
    return WORKS;  // e.g. can the balls be placed at least x apart?
}
`,N=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    auto works = [&](int x) {  // as x grows: true, ..., true, false, ..., false
        return WORKS;  // e.g. can the balls be placed at least x apart?
    };

    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(mid)) {
            left = mid + 1;  // mid works; look for something larger
        } else {
            right = mid - 1;
        }
    }

    return right;  // largest x that works
}
`,P=`def fn(arr):
    def works(x):  # as x grows: False, ..., False, True, ..., True
        return WORKS  # e.g. can every pile be eaten at speed x in time?

    left = SMALLEST_POSSIBLE
    right = LARGEST_POSSIBLE

    while left <= right:
        mid = (left + right) // 2

        if works(mid):
            right = mid - 1  # mid works; look for something smaller
        else:
            left = mid + 1

    return left  # smallest x that works
`,j=`const fn = (arr) => {
    const works = (x) => { // as x grows: false, ..., false, true, ..., true
        return WORKS // e.g. can every pile be eaten at speed x in time?
    }

    let left = SMALLEST_POSSIBLE
    let right = LARGEST_POSSIBLE

    while (left <= right) {
        const mid = Math.floor((left + right) / 2)

        if (works(mid)) {
            right = mid - 1 // mid works; look for something smaller
        } else {
            left = mid + 1
        }
    }

    return left // smallest x that works
}
`,M=`public int fn(int[] arr) {
    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(arr, mid)) {
            right = mid - 1;  // mid works; look for something smaller
        } else {
            left = mid + 1;
        }
    }

    return left;  // smallest x that works
}

// as x grows: false, ..., false, true, ..., true
private boolean works(int[] arr, int x) {
    return WORKS;  // e.g. can every pile be eaten at speed x in time?
}
`,I=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    auto works = [&](int x) {  // as x grows: false, ..., false, true, ..., true
        return WORKS;  // e.g. can every pile be eaten at speed x in time?
    };

    int left = SMALLEST_POSSIBLE;
    int right = LARGEST_POSSIBLE;

    while (left <= right) {
        int mid = left + (right - left) / 2;

        if (works(mid)) {
            right = mid - 1;  // mid works; look for something smaller
        } else {
            left = mid + 1;
        }
    }

    return left;  // smallest x that works
}
`,E=`def fn(arr, target):  # first index i with arr[i] >= target
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] >= target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,O=`const fn = (arr, target) => { // first index i with arr[i] >= target
    let left = 0
    let right = arr.length // not length - 1: the answer can be arr.length

    while (left < right) {
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] >= target) {
            right = mid // mid may be the answer, so keep it
        } else {
            left = mid + 1
        }
    }

    return left
}
`,q=`// first index i with arr[i] >= target
public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length;  // not length - 1: the answer can be arr.length

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,z=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {  // first index i with arr[i] >= target
    int left = 0;
    int right = arr.size();  // not size - 1: the answer can be arr.size()

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] >= target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,D=`def fn(arr, target):  # first index i with arr[i] > target; the last copy of target is at i - 1
    left = 0
    right = len(arr)  # not len - 1: the answer can be len(arr)

    while left < right:
        mid = (left + right) // 2

        if arr[mid] > target:
            right = mid  # mid may be the answer, so keep it
        else:
            left = mid + 1

    return left
`,C=`const fn = (arr, target) => { // first index i with arr[i] > target; the last copy of target is at i - 1
    let left = 0
    let right = arr.length // not length - 1: the answer can be arr.length

    while (left < right) {
        const mid = Math.floor((left + right) / 2)

        if (arr[mid] > target) {
            right = mid // mid may be the answer, so keep it
        } else {
            left = mid + 1
        }
    }

    return left
}
`,J=`// first index i with arr[i] > target; the last copy of target is at i - 1
public int fn(int[] arr, int target) {
    int left = 0;
    int right = arr.length;  // not length - 1: the answer can be arr.length

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,R=`#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {  // first index i with arr[i] > target; the last copy of target is at i - 1
    int left = 0;
    int right = arr.size();  // not size - 1: the answer can be arr.size()

    while (left < right) {
        int mid = left + (right - left) / 2;

        if (arr[mid] > target) {
            right = mid;  // mid may be the answer, so keep it
        } else {
            left = mid + 1;
        }
    }

    return left;
}
`,B=`def fn(n, k):
    is_set = (n >> k) & 1
    set_k = n | (1 << k)
    clear_k = n & ~(1 << k)
    toggle_k = n ^ (1 << k)
    lowest = n & -n  # lowest set bit, as a value
    drop_lowest = n & (n - 1)  # n with its lowest set bit removed
    count = bin(n).count('1')  # set bits; n.bit_count() in Python 3.10+
    is_power_of_two = n > 0 and n & (n - 1) == 0
`,F=`const fn = (n, k) => { // 32-bit signed ints; use >>> for an unsigned shift
    const isSet = (n >> k) & 1
    const setK = n | (1 << k)
    const clearK = n & ~(1 << k)
    const toggleK = n ^ (1 << k)
    const lowest = n & -n // lowest set bit, as a value
    const dropLowest = n & (n - 1) // n with its lowest set bit removed
    let count = 0
    for (let m = n; m !== 0; m &= m - 1) count++ // set bits: each step drops the lowest one
    const isPowerOfTwo = n > 0 && (n & (n - 1)) === 0
}
`,G=`public void fn(int n, int k) {  // use >>> for an unsigned shift
    int isSet = (n >> k) & 1;
    int setK = n | (1 << k);
    int clearK = n & ~(1 << k);
    int toggleK = n ^ (1 << k);
    int lowest = n & -n;  // lowest set bit, as a value
    int dropLowest = n & (n - 1);  // n with its lowest set bit removed
    int count = Integer.bitCount(n);  // set bits
    boolean isPowerOfTwo = n > 0 && (n & (n - 1)) == 0;
}
`,Y=`using namespace std;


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
`,H=`def fn(nums):
    n = len(nums)
    ans = []

    for mask in range(1 << n):  # each of the 2^n masks is one subset
        ans.append([nums[i] for i in range(n) if mask >> i & 1])

    return ans
`,V=`const fn = (nums) => {
    const n = nums.length
    const ans = []

    for (let mask = 0; mask < (1 << n); mask++) { // each of the 2^n masks is one subset
        ans.push(nums.filter((_, i) => (mask >> i) & 1))
    }

    return ans
}
`,W=`import java.util.ArrayList;
import java.util.List;


public List<List<Integer>> fn(int[] nums) {
    int n = nums.length;
    List<List<Integer>> ans = new ArrayList<>();

    for (int mask = 0; mask < (1 << n); mask++) {  // each of the 2^n masks is one subset
        List<Integer> subset = new ArrayList<>();
        for (int i = 0; i < n; i++) {
            if (((mask >> i) & 1) == 1) {
                subset.add(nums[i]);
            }
        }
        ans.add(subset);
    }

    return ans;
}
`,K=`#include <vector>

using namespace std;


vector<vector<int>> fn(vector<int>& nums) {
    int n = nums.size();
    vector<vector<int>> ans;

    for (int mask = 0; mask < (1 << n); mask++) {  // each of the 2^n masks is one subset
        vector<int> subset;
        for (int i = 0; i < n; i++) {
            if ((mask >> i) & 1) {
                subset.push_back(nums[i]);
            }
        }
        ans.push_back(subset);
    }

    return ans;
}
`,U=`# Slot          Can reach   Count ways   Max value
# NOTHING       False       0            -inf
# EMPTY         True        1            0
# EXTEND(r)     r           r            r + value
# MERGE(a, b)   a or b      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:
        for x in range(goal, size - 1, -1):  # backward: best[x - size] doesn't use this item yet, so it's used at most once
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
`,Q=`// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -Infinity
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        Math.max(a, b)


const fn = (sizes, goal) => {
    const best = new Array(goal + 1).fill(NOTHING) // best[x] = answer for a total of exactly x
    best[0] = EMPTY // total 0: choose nothing

    for (const size of sizes) {
        for (let x = goal; x >= size; x--) { // backward: best[x - size] doesn't use this item yet, so it's used at most once
            best[x] = MERGE(best[x], EXTEND(best[x - size]))
        }
    }

    return best[goal]
}
`,X=`import java.util.Arrays;


// Slot          Can reach   Count ways   Max value
// NOTHING       false (0)   0            -INF
// EMPTY         true (1)    1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a | b       a + b        max(a, b)

public int fn(int[] sizes, int goal) {
    final int INF = Integer.MAX_VALUE;
    int[] best = new int[goal + 1];  // best[x] = answer for a total of exactly x
    Arrays.fill(best, NOTHING);
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,$=`#include <algorithm>
#include <vector>

using namespace std;

// Slot          Can reach   Count ways   Max value
// NOTHING       false       0            -INF
// EMPTY         true        1            0
// EXTEND(r)     r           r            r + value
// MERGE(a, b)   a || b      a + b        max(a, b)


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {
        for (int x = goal; x >= size; x--) {  // backward: best[x - size] doesn't use this item yet, so it's used at most once
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,Z=`def fn(arr):
    n = len(arr)
    best = [0] * (n + 1)  # best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY  # answer for no elements

    for i in range(1, n + 1):  # smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE  # from best[i - 1], best[i - 2], ... or best[j] for j < i

    return best[n]
`,nn=`const fn = (arr) => {
    const n = arr.length
    const best = new Array(n + 1).fill(0) // best[i] = answer for arr[0..i-1], the first i elements
    best[0] = EMPTY // answer for no elements

    for (let i = 1; i <= n; i++) { // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n]
}
`,en=`public int fn(int[] arr) {
    int n = arr.length;
    int[] best = new int[n + 1];  // best[i] = answer for arr[0..i-1], the first i elements
    best[0] = EMPTY;  // answer for no elements

    for (int i = 1; i <= n; i++) {  // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE;  // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n];
}
`,tn=`#include <vector>
#include <algorithm>

using namespace std;


int fn(vector<int>& arr) {
    int n = arr.size();
    vector<int> best(n + 1, 0);  // best[i] = answer for arr[:i], the first i elements
    best[0] = EMPTY;  // answer for no elements

    for (int i = 1; i <= n; i++) {  // smaller prefixes first, so everything best[i] reads is filled
        best[i] = RECURRENCE;  // from best[i - 1], best[i - 2], ... or best[j] for j < i
    }

    return best[n];
}
`,rn=`def kadane(arr: list[int]) -> int:
    best_ending_here = best = arr[0]

    for num in arr[1:]:
        best_ending_here = max(best_ending_here + num, num)  # extend the run, or start over at num
        best = max(best, best_ending_here)

    return best
`,sn=`const kadane = (arr) => {
    let bestEndingHere = arr[0]
    let best = arr[0]

    for (let i = 1; i < arr.length; i++) {
        bestEndingHere = Math.max(bestEndingHere + arr[i], arr[i]) // extend the run, or start over at arr[i]
        best = Math.max(best, bestEndingHere)
    }

    return best
}
`,on=`public int kadane(int[] arr) {
    int bestEndingHere = arr[0];
    int best = arr[0];

    for (int i = 1; i < arr.length; i++) {
        int num = arr[i];
        bestEndingHere = Math.max(bestEndingHere + num, num);  // extend the run, or start over at num
        best = Math.max(best, bestEndingHere);
    }

    return best;
}
`,an=`#include <vector>
#include <algorithm>

using namespace std;


int kadane(vector<int>& arr) {
    int best_ending_here = arr[0];
    int best = arr[0];

    for (int i = 1; i < (int)arr.size(); i++) {
        best_ending_here = max(best_ending_here + arr[i], arr[i]);  // extend the run, or start over at arr[i]
        best = max(best, best_ending_here);
    }

    return best;
}
`,ln=`def fn(arr):
    if not arr:
        return 0

    best = [1] * len(arr)  # best[i] = longest valid subsequence ending at arr[i]

    for i in range(len(arr)):
        for j in range(i):
            if CAN_FOLLOW:  # can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1)

    return max(best)
`,cn=`const fn = (arr) => {
    if (arr.length === 0) return 0

    const best = new Array(arr.length).fill(1) // best[i] = longest valid subsequence ending at arr[i]

    for (let i = 0; i < arr.length; i++) {
        for (let j = 0; j < i; j++) {
            if (CAN_FOLLOW) { // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = Math.max(best[i], best[j] + 1)
            }
        }
    }

    return Math.max(...best)
}
`,dn=`import java.util.Arrays;


public int fn(int[] arr) {
    if (arr.length == 0) return 0;

    int[] best = new int[arr.length];  // best[i] = longest valid subsequence ending at arr[i]
    Arrays.fill(best, 1);

    for (int i = 0; i < arr.length; i++) {
        for (int j = 0; j < i; j++) {
            if (CAN_FOLLOW) {  // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = Math.max(best[i], best[j] + 1);
            }
        }
    }

    return Arrays.stream(best).max().getAsInt();
}
`,un=`#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    if (arr.empty()) {
        return 0;
    }

    vector<int> best(arr.size(), 1);  // best[i] = longest valid subsequence ending at arr[i]

    for (int i = 0; i < (int)arr.size(); i++) {
        for (int j = 0; j < i; j++) {
            if (CAN_FOLLOW) {  // can arr[i] come right after arr[j]? e.g. arr[j] < arr[i]
                best[i] = max(best[i], best[j] + 1);
            }
        }
    }

    return *max_element(best.begin(), best.end());
}
`,hn=`def fn(s1, s2):
    m, n = len(s1), len(s2)
    best = [[0] * (n + 1) for _ in range(m + 1)]  # best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for i in range(1, m + 1):
        for j in range(1, n + 1):
            if s1[i - 1] == s2[j - 1]:  # last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            else:
                best[i][j] = max(best[i - 1][j], best[i][j - 1])

    return best[m][n]
`,fn=`const fn = (s1, s2) => {
    const m = s1.length
    const n = s2.length
    const best = Array.from({ length: m + 1 }, () => new Array(n + 1).fill(0)) // best[i][j] = answer for s1[0..i-1] and s2[0..j-1]; row and column 0 are empty prefixes

    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (s1[i - 1] === s2[j - 1]) { // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1
            } else {
                best[i][j] = Math.max(best[i - 1][j], best[i][j - 1])
            }
        }
    }

    return best[m][n]
}
`,pn=`public int fn(String s1, String s2) {
    int m = s1.length();
    int n = s2.length();
    int[][] best = new int[m + 1][n + 1];  // best[i][j] = answer for s1[0..i-1] and s2[0..j-1]; row and column 0 are empty prefixes

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1.charAt(i - 1) == s2.charAt(j - 1)) {  // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1;
            } else {
                best[i][j] = Math.max(best[i - 1][j], best[i][j - 1]);
            }
        }
    }

    return best[m][n];
}
`,gn=`#include <algorithm>
#include <string>
#include <vector>

using namespace std;


int fn(const string& s1, const string& s2) {
    int m = s1.size();
    int n = s2.size();
    vector<vector<int>> best(m + 1, vector<int>(n + 1, 0));  // best[i][j] = answer for s1[:i] and s2[:j]; row and column 0 are empty prefixes

    for (int i = 1; i <= m; i++) {
        for (int j = 1; j <= n; j++) {
            if (s1[i - 1] == s2[j - 1]) {  // last characters of the two prefixes
                best[i][j] = best[i - 1][j - 1] + 1;
            } else {
                best[i][j] = max(best[i - 1][j], best[i][j - 1]);
            }
        }
    }

    return best[m][n];
}
`,mn=`from functools import cache


def fn(arr):
    @cache
    def best(i):  # best(i) = answer for arr[:i], the first i elements
        if i == 0:
            return EMPTY  # answer for no elements
        return RECURRENCE  # from best(i - 1), best(i - 2), ... or best(j) for j < i

    return best(len(arr))
`,wn=`const fn = (arr) => {
    const memo = new Map()

    const best = (i) => { // best(i) = answer for arr[0..i-1], the first i elements
        if (i === 0) {
            return EMPTY // answer for no elements
        }
        if (memo.has(i)) {
            return memo.get(i)
        }

        const ans = RECURRENCE // from best(i - 1), best(i - 2), ... or best(j) for j < i
        memo.set(i, ans)
        return ans
    }

    return best(arr.length)
}
`,bn=`import java.util.HashMap;
import java.util.Map;


Map<Integer, Integer> memo = new HashMap<>();

public int fn(int[] arr) {
    memo.clear();
    return best(arr.length, arr);
}

// best(i) = answer for arr[0..i-1], the first i elements
public int best(int i, int[] arr) {
    if (i == 0) {
        return EMPTY;  // answer for no elements
    }

    if (memo.containsKey(i)) {
        return memo.get(i);
    }

    int ans = RECURRENCE;  // from best(i - 1, arr), best(i - 2, arr), ... or best(j, arr) for j < i
    memo.put(i, ans);
    return ans;
}
`,vn=`#include <algorithm>
#include <unordered_map>
#include <vector>

using namespace std;


int best(int i, vector<int>& arr, unordered_map<int, int>& memo) {  // best(i) = answer for arr[:i], the first i elements
    if (i == 0) {
        return EMPTY;  // answer for no elements
    }

    if (memo.count(i)) {
        return memo[i];
    }

    int ans = RECURRENCE;  // from best(i - 1, ...), best(i - 2, ...), ... or best(j, ...) for j < i
    memo[i] = ans;
    return ans;
}

int fn(vector<int>& arr) {
    unordered_map<int, int> memo;
    return best(arr.size(), arr, memo);
}
`,kn=`# Slot          Fewest items   Count ways   Max value
# NOTHING       inf            0            -inf
# EMPTY         0              1            0
# EXTEND(r)     r + 1          r            r + value
# MERGE(a, b)   min(a, b)      a + b        max(a, b)


def fn(sizes, goal):
    best = [NOTHING] * (goal + 1)  # best[x] = answer for a total of exactly x
    best[0] = EMPTY  # total 0: choose nothing

    for size in sizes:  # items outer: counts combinations, not orderings
        for x in range(size, goal + 1):  # forward: best[x - size] may already use this item, so it can repeat
            best[x] = MERGE(best[x], EXTEND(best[x - size]))

    return best[goal]
`,xn=`// Slot          Fewest items   Count ways   Max value
// NOTHING       Infinity       0            -Infinity
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   Math.min(a, b) a + b        Math.max(a, b)


const fn = (sizes, goal) => {
    const best = new Array(goal + 1).fill(NOTHING) // best[x] = answer for a total of exactly x
    best[0] = EMPTY // total 0: choose nothing

    for (const size of sizes) { // items outer: counts combinations, not orderings
        for (let x = size; x <= goal; x++) { // forward: best[x - size] may already use this item, so it can repeat
            best[x] = MERGE(best[x], EXTEND(best[x - size]))
        }
    }

    return best[goal]
}
`,yn=`import java.util.Arrays;


// Slot          Fewest items   Count ways   Max value
// NOTHING       INF            0            -INF
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   min(a, b)      a + b        max(a, b)

public int fn(int[] sizes, int goal) {
    final int INF = Integer.MAX_VALUE;
    int[] best = new int[goal + 1];  // best[x] = answer for a total of exactly x
    Arrays.fill(best, NOTHING);
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {  // items outer: counts combinations, not orderings
        for (int x = size; x <= goal; x++) {  // forward: best[x - size] may already use this item, so it can repeat
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,_n=`#include <algorithm>
#include <vector>

using namespace std;

// Slot          Fewest items   Count ways   Max value
// NOTHING       INF            0            -INF
// EMPTY         0              1            0
// EXTEND(r)     r + 1          r            r + value
// MERGE(a, b)   min(a, b)      a + b        max(a, b)


int fn(vector<int>& sizes, int goal) {
    vector<int> best(goal + 1, NOTHING);  // best[x] = answer for a total of exactly x
    best[0] = EMPTY;  // total 0: choose nothing

    for (int size : sizes) {  // items outer: counts combinations, not orderings
        for (int x = size; x <= goal; x++) {  // forward: best[x - size] may already use this item, so it can repeat
            if (best[x - size] != NOTHING) {  // EXTEND(NOTHING) would overflow
                best[x] = MERGE(best[x], EXTEND(best[x - size]));
            }
        }
    }

    return best[goal];
}
`,Ln=`class Node:
    def __init__(self, key=0, val=0):
        self.key = key
        self.val = val
        self.prev = None
        self.next = None


class LRUCache:
    def __init__(self, capacity):
        self.capacity = capacity
        self.cache = {}
        self.head = Node()
        self.tail = Node()
        self.head.next = self.tail
        self.tail.prev = self.head

    def _remove(self, node):
        node.prev.next = node.next
        node.next.prev = node.prev

    def _add_to_front(self, node):
        node.prev = self.head
        node.next = self.head.next
        self.head.next.prev = node
        self.head.next = node

    def get(self, key):
        if key not in self.cache:
            return -1
        node = self.cache[key]
        self._remove(node)
        self._add_to_front(node)
        return node.val

    def put(self, key, val):
        if key in self.cache:
            self._remove(self.cache[key])
        node = Node(key, val)
        self.cache[key] = node
        self._add_to_front(node)

        if len(self.cache) > self.capacity:
            lru = self.tail.prev
            self._remove(lru)
            del self.cache[lru.key]
`,Sn=`class Node {
    constructor(key = 0, val = 0) {
        this.key = key
        this.val = val
        this.prev = null
        this.next = null
    }
}

class LRUCache {
    constructor(capacity) {
        this.capacity = capacity
        this.cache = new Map()
        this.head = new Node()
        this.tail = new Node()
        this.head.next = this.tail
        this.tail.prev = this.head
    }

    _remove(node) {
        node.prev.next = node.next
        node.next.prev = node.prev
    }

    _addToFront(node) {
        node.prev = this.head
        node.next = this.head.next
        this.head.next.prev = node
        this.head.next = node
    }

    get(key) {
        if (!this.cache.has(key)) return -1
        const node = this.cache.get(key)
        this._remove(node)
        this._addToFront(node)
        return node.val
    }

    put(key, val) {
        if (this.cache.has(key)) {
            this._remove(this.cache.get(key))
        }
        const node = new Node(key, val)
        this.cache.set(key, node)
        this._addToFront(node)

        if (this.cache.size > this.capacity) {
            const lru = this.tail.prev
            this._remove(lru)
            this.cache.delete(lru.key)
        }
    }
}
`,An=`import java.util.HashMap;
import java.util.Map;


class LRUCache {
    private static class Node {
        int key;
        int val;
        Node prev;
        Node next;

        Node(int key, int val) {
            this.key = key;
            this.val = val;
        }
    }

    private final int capacity;
    private final Map<Integer, Node> cache;
    private final Node head;
    private final Node tail;

    public LRUCache(int capacity) {
        this.capacity = capacity;
        this.cache = new HashMap<>();
        this.head = new Node(0, 0);
        this.tail = new Node(0, 0);
        head.next = tail;
        tail.prev = head;
    }

    private void remove(Node node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }

    private void addToFront(Node node) {
        node.prev = head;
        node.next = head.next;
        head.next.prev = node;
        head.next = node;
    }

    public int get(int key) {
        if (!cache.containsKey(key)) return -1;
        Node node = cache.get(key);
        remove(node);
        addToFront(node);
        return node.val;
    }

    public void put(int key, int val) {
        if (cache.containsKey(key)) {
            remove(cache.get(key));
        }
        Node node = new Node(key, val);
        cache.put(key, node);
        addToFront(node);

        if (cache.size() > capacity) {
            Node lru = tail.prev;
            remove(lru);
            cache.remove(lru.key);
        }
    }
}
`,Tn=`#include <unordered_map>

using namespace std;


class LRUCache {
private:
    struct Node {
        int key;
        int val;
        Node* prev;
        Node* next;
        Node(int k = 0, int v = 0) : key(k), val(v), prev(nullptr), next(nullptr) {}
    };

    int capacity;
    unordered_map<int, Node*> cache;
    Node* head;
    Node* tail;

    void remove(Node* node) {
        node->prev->next = node->next;
        node->next->prev = node->prev;
    }

    void addToFront(Node* node) {
        node->prev = head;
        node->next = head->next;
        head->next->prev = node;
        head->next = node;
    }

public:
    LRUCache(int capacity) : capacity(capacity) {
        head = new Node();
        tail = new Node();
        head->next = tail;
        tail->prev = head;
    }

    int get(int key) {
        if (!cache.count(key)) return -1;
        Node* node = cache[key];
        remove(node);
        addToFront(node);
        return node->val;
    }

    void put(int key, int val) {
        if (cache.count(key)) {
            Node* old = cache[key];
            remove(old);
            delete old;
        }
        Node* node = new Node(key, val);
        cache[key] = node;
        addToFront(node);

        if ((int)cache.size() > capacity) {
            Node* lru = tail->prev;
            remove(lru);
            cache.erase(lru->key);
            delete lru;
        }
    }
};
`,Nn=`class TrieNode:
    def __init__(self) -> None:
        self.children = {}
        self.is_word = False


class Trie:
    def __init__(self) -> None:
        self.root = TrieNode()

    def build(self, words: list[str]) -> None:
        for word in words:
            self.insert(word)

    def insert(self, word: str) -> None:
        node = self.root

        for char in word:
            if char not in node.children:
                node.children[char] = TrieNode()
            node = node.children[char]

        node.is_word = True

    def search(self, word: str) -> bool:
        node = self.root

        for char in word:
            if char not in node.children:
                return False
            node = node.children[char]

        return node.is_word

    def starts_with(self, prefix: str) -> bool:
        node = self.root

        for char in prefix:
            if char not in node.children:
                return False
            node = node.children[char]

        return True

    def collect_words(self, node: TrieNode, prefix: str) -> list[str]:
        words = []

        if node.is_word:
            words.append(prefix)

        for char, child_node in node.children.items():
            words.extend(self.collect_words(child_node, prefix + char))

        return words

    def __repr__(self) -> str:
        return 'Trie:\\n' + self._print_trie(self.root)

    def _print_trie(self, node: TrieNode | None, level: int = 0, prefix: str = '') -> str:
        output = ''
        prefix_str = '    ' * level + prefix

        if not node:
            return output

        if node.is_word:
            output += prefix_str + ' ├─ ' + '(*)' + '\\n'

        for i, (char, child_node) in enumerate(node.children.items()):
            is_last = i == len(node.children) - 1
            marker = '└─ ' if is_last else '├─ '
            output += prefix_str + marker + char + '\\n'
            output += self._print_trie(child_node, level + 1, '    │' if not is_last else '     ')

        return output
`,Pn=`class TrieNode {
    constructor() {
        this.children = {}
        this.isWord = false
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode()
    }

    build(words) {
        for (const word of words) {
            this.insert(word)
        }
    }

    insert(word) {
        let node = this.root

        for (const char of word) {
            if (!(char in node.children)) {
                node.children[char] = new TrieNode()
            }
            node = node.children[char]
        }

        node.isWord = true
    }

    search(word) {
        let node = this.root

        for (const char of word) {
            if (!(char in node.children)) {
                return false
            }
            node = node.children[char]
        }

        return node.isWord
    }

    startsWith(prefix) {
        let node = this.root

        for (const char of prefix) {
            if (!(char in node.children)) {
                return false
            }
            node = node.children[char]
        }

        return true
    }

    collectWords(node, prefix) {
        const words = []

        if (node.isWord) {
            words.push(prefix)
        }

        for (const [char, childNode] of Object.entries(node.children)) {
            words.push(...this.collectWords(childNode, prefix + char))
        }

        return words
    }

    toString() {
        return 'Trie:\\n' + this._printTrie(this.root)
    }

    _printTrie(node, level = 0, prefix = '') {
        let output = ''
        const prefixStr = '    '.repeat(level) + prefix

        if (!node) {
            return output
        }

        if (node.isWord) {
            output += prefixStr + ' ├─ ' + '(*)' + '\\n'
        }

        const children = Object.entries(node.children)
        children.forEach(([char, childNode], i) => {
            const isLast = i === children.length - 1
            const marker = isLast ? '└─ ' : '├─ '
            output += prefixStr + marker + char + '\\n'
            output += this._printTrie(childNode, level + 1, isLast ? '     ' : '    │')
        })

        return output
    }
}
`,jn=`import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


class TrieNode {
    Map<Character, TrieNode> children;
    boolean isWord;

    public TrieNode() {
        this.children = new HashMap<>();
        this.isWord = false;
    }
}

class Trie {
    TrieNode root;

    public Trie() {
        this.root = new TrieNode();
    }

    public void build(String[] words) {
        for (String word : words) {
            insert(word);
        }
    }

    public void insert(String word) {
        TrieNode node = root;

        for (char ch : word.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                node.children.put(ch, new TrieNode());
            }
            node = node.children.get(ch);
        }

        node.isWord = true;
    }

    public boolean search(String word) {
        TrieNode node = root;

        for (char ch : word.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                return false;
            }
            node = node.children.get(ch);
        }

        return node.isWord;
    }

    public boolean startsWith(String prefix) {
        TrieNode node = root;

        for (char ch : prefix.toCharArray()) {
            if (!node.children.containsKey(ch)) {
                return false;
            }
            node = node.children.get(ch);
        }

        return true;
    }

    public List<String> collectWords(TrieNode node, String prefix) {
        List<String> words = new ArrayList<>();

        if (node.isWord) {
            words.add(prefix);
        }

        for (Map.Entry<Character, TrieNode> entry : node.children.entrySet()) {
            words.addAll(collectWords(entry.getValue(), prefix + entry.getKey()));
        }

        return words;
    }

    @Override
    public String toString() {
        return "Trie:\\n" + printTrie(root, 0, null);
    }

    private String printTrie(TrieNode node, int level, String prefix) {
        StringBuilder output = new StringBuilder();
        String prefixStr = "\\t".repeat(level) + prefix;

        if (node == null) {
            return output.toString();
        }

        if (node.isWord) {
            output.append(prefixStr).append(" ├─ ").append("(*)").append("\\n");
        }

        int i = 0;

        for (Map.Entry<Character, TrieNode> entry : node.children.entrySet()) {
            boolean isLast = i == node.children.size() - 1;
            String marker = isLast ? "└─ " : "├─ ";
            output.append(prefixStr).append(marker).append(entry.getKey()).append("\\n");
            output.append(printTrie(entry.getValue(), level + 1, isLast ? "    │" : "     "));
            i++;
        }

        return output.toString();
    }
}
`,Mn=`#include <iostream>
#include <unordered_map>
#include <vector>
#include <memory>

using namespace std;


class TrieNode {
public:
    unordered_map<char, shared_ptr<TrieNode>> children;
    bool is_word;

    TrieNode() : is_word(false) {}
};

class Trie {
private:
    shared_ptr<TrieNode> root;

public:
    Trie() : root(make_shared<TrieNode>()) {}

    void build(const vector<string>& words) {
        for (const auto& word : words) {
            insert(word);
        }
    }

    void insert(const string& word) {
        shared_ptr<TrieNode> node = root;

        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                node->children[ch] = make_shared<TrieNode>();
            }
            node = node->children[ch];
        }

        node->is_word = true;
    }

    bool search(const string& word) {
        shared_ptr<TrieNode> node = root;

        for (char ch : word) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }
            node = node->children[ch];
        }

        return node->is_word;
    }

    bool startsWith(const string& prefix) {
        shared_ptr<TrieNode> node = root;

        for (char ch : prefix) {
            if (node->children.find(ch) == node->children.end()) {
                return false;
            }
            node = node->children[ch];
        }

        return true;
    }

    vector<string> collectWords(shared_ptr<TrieNode> node, const string& prefix) {
        vector<string> words;

        if (node->is_word) {
            words.push_back(prefix);
        }

        for (const auto& [ch, childNode] : node->children) {
            auto childWords = collectWords(childNode, prefix + ch);
            words.insert(words.end(), childWords.begin(), childWords.end());
        }

        return words;
    }

    vector<string> collectWords() {
        return collectWords(root, "");
    }
};
`,In=`class UnionFind:
    def __init__(self, n: int) -> None:
        self.root = list(range(n))

    def find(self, a: int) -> int:
        return a if a == self.root[a] else self.find(self.root[a])

    def union(self, a: int, b: int) -> None:
        self.root[self.find(a)] = self.find(b)

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def __repr__(self) -> str:
        n = len(self.root)
        lines = []
        components = {}

        for i in range(n):
            root = self.find(i)

            if root not in components:
                components[root] = []

            components[root].append(i)

        for component in components.values():
            lines.append(' - '.join(f'({node})' for node in component))

        return '\\n'.join(lines)
`,En=`class UnionFind {
    constructor(n) {
        this.root = [...Array(n).keys()]
    }

    find(a) {
        return a === this.root[a] ? a : this.find(this.root[a])
    }

    union(a, b) {
        this.root[this.find(a)] = this.find(b)
    }

    connected(a, b) {
        return this.find(a) === this.find(b)
    }

    toString() {
        const n = this.root.length
        const lines = []
        const components = {}

        for (let i = 0; i < n; i++) {
            const root = this.find(i)

            if (!(root in components)) {
                components[root] = []
            }

            components[root].push(i)
        }

        for (const component of Object.values(components)) {
            lines.push(\`(\${component.join(' - ')})\`)
        }

        return lines.join('\\n')
    }
}
`,On=`import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


public class UnionFind {
    private int[] root;

    public UnionFind(int n) {
        this.root = new int[n];
        for (int i = 0; i < n; i++) {
            this.root[i] = i;
        }
    }

    public int find(int a) {
        if (a == root[a]) {
            return a;
        }
        return root[a] = find(root[a]);
    }

    public void union(int a, int b) {
        root[find(a)] = find(b);
    }

    public boolean connected(int a, int b) {
        return find(a) == find(b);
    }

    @Override
    public String toString() {
        int n = root.length;
        List<List<Integer>> components = new ArrayList<>();
        Map<Integer, List<Integer>> componentMap = new HashMap<>();

        for (int i = 0; i < n; i++) {
            int root = find(i);

            if (!componentMap.containsKey(root)) {
                componentMap.put(root, new ArrayList<>());
            }

            componentMap.get(root).add(i);
        }

        StringBuilder sb = new StringBuilder();

        for (List<Integer> component : componentMap.values()) {
            sb.append(" - ").append(component);
        }

        return sb.toString();
    }
}
`,qn=`#include <iostream>
#include <string>
#include <vector>

using namespace std;


class UnionFind {
private:
    vector<int> root;

public:
    UnionFind(int n) : root(n) {
        for (int i = 0; i < n; ++i) {
            root[i] = i;
        }
    }

    int find(int a) {
        return a == root[a] ? a : root[a] = find(root[a]);
    }

    void unionSets(int a, int b) {
        root[find(a)] = find(b);
    }

    bool connected(int a, int b) {
        return find(a) == find(b);
    }

    string toString() {
        int n = root.size();
        vector<vector<int>> components(n);

        for (int i = 0; i < n; ++i) {
            components[find(i)].push_back(i);
        }

        string result;

        for (const auto& component : components) {
            if (!component.empty()) {
                for (int node : component) {
                    result += "(" + to_string(node) + ") - ";
                }
                result.pop_back();
                result.pop_back();
                result += "\\n";
            }
        }

        return result;
    }
};
`,zn=`class UnionFind:
    def __init__(self, n: int) -> None:
        self.root = list(range(n))
        self.rank = [1] * n

    def find(self, a: int) -> int:
        if self.root[a] != a:
            self.root[a] = self.find(self.root[a])  # path compression: point straight at the root
        return self.root[a]

    def union(self, a: int, b: int) -> None:
        root_a = self.find(a)
        root_b = self.find(b)

        if root_a != root_b:
            if self.rank[root_a] < self.rank[root_b]:
                self.root[root_a] = root_b
            elif self.rank[root_a] > self.rank[root_b]:
                self.root[root_b] = root_a
            else:
                self.root[root_b] = root_a
                self.rank[root_a] += 1

    def connected(self, a: int, b: int) -> bool:
        return self.find(a) == self.find(b)

    def __repr__(self) -> str:
        n = len(self.root)
        lines = []
        components = {}

        for i in range(n):
            root = self.find(i)

            if root not in components:
                components[root] = []

            components[root].append(i)

        for component in components.values():
            lines.append(' - '.join(f'({node})' for node in component))

        return '\\n'.join(lines)
`,Dn=`class UnionFind {
    constructor(n) {
        this.root = [...Array(n).keys()]
        this.rank = Array(n).fill(1)
    }

    find(a) {
        if (this.root[a] !== a) {
            this.root[a] = this.find(this.root[a]) // path compression: point straight at the root
        }
        return this.root[a]
    }

    union(a, b) {
        const rootA = this.find(a)
        const rootB = this.find(b)

        if (rootA !== rootB) {
            if (this.rank[rootA] < this.rank[rootB]) {
                this.root[rootA] = rootB
            } else if (this.rank[rootA] > this.rank[rootB]) {
                this.root[rootB] = rootA
            } else {
                this.root[rootB] = rootA
                this.rank[rootA]++
            }
        }
    }

    connected(a, b) {
        return this.find(a) === this.find(b)
    }

    toString() {
        const n = this.root.length
        const lines = []
        const components = {}

        for (let i = 0; i < n; i++) {
            const root = this.find(i)

            if (!(root in components)) {
                components[root] = []
            }

            components[root].push(i)
        }

        for (const component of Object.values(components)) {
            lines.push(component.map(node => \`(\${node})\`).join(' - '))
        }

        return lines.join('\\n')
    }
}
`,Cn=`import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;


class UnionFind {
    int[] root;
    int[] rank;

    public UnionFind(int n) {
        this.root = new int[n];
        this.rank = new int[n];

        for (int i = 0; i < n; i++) {
            this.root[i] = i;
            this.rank[i] = 1;
        }
    }

    public int find(int a) {
        if (root[a] != a) {
            root[a] = find(root[a]);  // path compression: point straight at the root
        }
        return root[a];
    }

    public void union(int a, int b) {
        int rootA = find(a);
        int rootB = find(b);

        if (rootA != rootB) {
            if (rank[rootA] < rank[rootB]) {
                root[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                root[rootB] = rootA;
            } else {
                root[rootB] = rootA;
                rank[rootA]++;
            }
        }
    }

    public boolean connected(int a, int b) {
        return find(a) == find(b);
    }

    @Override
    public String toString() {
        int n = root.length;
        Map<Integer, List<Integer>> componentMap = new HashMap<>();

        for (int i = 0; i < n; i++) {
            int root = find(i);

            if (!componentMap.containsKey(root)) {
                componentMap.put(root, new ArrayList<>());
            }

            componentMap.get(root).add(i);
        }

        StringBuilder sb = new StringBuilder();

        for (List<Integer> component : componentMap.values()) {
            sb.append(" - ").append(component);
        }

        return sb.toString();
    }
}
`,Jn=`#include <iostream>
#include <string>
#include <vector>

using namespace std;


class UnionFind {
private:
    vector<int> root;
    vector<int> rank;

public:
    UnionFind(int n) : root(n), rank(n, 1) {
        for (int i = 0; i < n; ++i) {
            root[i] = i;
        }
    }

    int find(int a) {
        if (root[a] != a) {
            root[a] = find(root[a]);  // path compression: point straight at the root
        }
        return root[a];
    }

    void unionSets(int a, int b) {
        int rootA = find(a);
        int rootB = find(b);

        if (rootA != rootB) {
            if (rank[rootA] < rank[rootB]) {
                root[rootA] = rootB;
            } else if (rank[rootA] > rank[rootB]) {
                root[rootB] = rootA;
            } else {
                root[rootB] = rootA;
                rank[rootA]++;
            }
        }
    }

    bool connected(int a, int b) {
        return find(a) == find(b);
    }

    string toString() {
        int n = root.size();
        vector<vector<int>> components(n);

        for (int i = 0; i < n; ++i) {
            components[find(i)].push_back(i);
        }

        string result;

        for (const auto& component : components) {
            if (!component.empty()) {
                for (int node : component) {
                    result += "(" + to_string(node) + ") - ";
                }
                result.pop_back();
                result.pop_back();
                result += "\\n";
            }
        }

        return result;
    }
};
`,Rn=`def bellman_ford(n: int, edges: list[tuple[int, int, int]], source: int) -> list[float] | None:  # edges = [(u, v, weight), ...]
    dist = [float('inf')] * n
    dist[source] = 0

    for _ in range(n - 1):  # after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        prev = dist[:]  # read last round's values so each round adds at most one edge
        for u, v, weight in edges:
            if prev[u] + weight < dist[v]:
                dist[v] = prev[u] + weight

    for u, v, weight in edges:
        if dist[u] + weight < dist[v]:
            return None  # still improving after n - 1 rounds: negative cycle

    return dist
`,Bn=`const bellmanFord = (n, edges, source) => { // edges = [[u, v, weight], ...]
    const dist = new Array(n).fill(Infinity)
    dist[source] = 0

    for (let round = 0; round < n - 1; round++) { // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        const prev = [...dist] // read last round's values so each round adds at most one edge
        for (const [u, v, weight] of edges) {
            if (prev[u] + weight < dist[v]) {
                dist[v] = prev[u] + weight
            }
        }
    }

    for (const [u, v, weight] of edges) {
        if (dist[u] + weight < dist[v]) {
            return null // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist
}
`,Fn=`import java.util.Arrays;
import java.util.List;


// edges = [{u, v, weight}, ...]; returns null on a negative cycle
public int[] bellmanFord(int n, List<int[]> edges, int source) {
    final int INF = Integer.MAX_VALUE;
    int[] dist = new int[n];
    Arrays.fill(dist, INF);
    dist[source] = 0;

    // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
    for (int round = 0; round < n - 1; round++) {
        int[] prev = dist.clone();  // read last round's values so each round adds at most one edge
        for (int[] edge : edges) {
            int u = edge[0];
            int v = edge[1];
            int weight = edge[2];

            if (prev[u] != INF && prev[u] + weight < dist[v]) {  // INF + weight would overflow
                dist[v] = prev[u] + weight;
            }
        }
    }

    for (int[] edge : edges) {
        int u = edge[0];
        int v = edge[1];
        int weight = edge[2];

        if (dist[u] != INF && dist[u] + weight < dist[v]) {
            return null;  // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist;
}
`,Gn=`#include <climits>
#include <tuple>
#include <vector>

using namespace std;


// edges = {(u, v, weight), ...}; returns {} on a negative cycle
vector<int> bellman_ford(int n, vector<tuple<int, int, int>>& edges, int source) {
    const int INF = INT_MAX;
    vector<int> dist(n, INF);
    dist[source] = 0;

    for (int i = 0; i < n - 1; i++) {  // after round r, dist covers paths of up to r edges; "at most k edges": k rounds, no cycle check
        vector<int> prev = dist;  // read last round's values so each round adds at most one edge
        for (auto& [u, v, weight] : edges) {
            if (prev[u] != INF && prev[u] + weight < dist[v]) {  // INF + weight would overflow
                dist[v] = prev[u] + weight;
            }
        }
    }

    for (auto& [u, v, weight] : edges) {
        if (dist[u] != INF && dist[u] + weight < dist[v]) {
            return {};  // still improving after n - 1 rounds: negative cycle
        }
    }

    return dist;
}
`,Yn=`from collections import deque


def fn(graph, start, target):  # graph[node] = list of neighbors
    queue = deque([start])
    seen = {start}  # mark when queued, not when popped, so nothing is queued twice
    steps = 0

    while queue:
        for _ in range(len(queue)):  # every node at distance steps
            node = queue.popleft()
            if node == target:
                return steps
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    queue.append(neighbor)
        steps += 1

    return -1  # target unreachable
`,Hn=`const fn = (graph, start, target) => { // graph[node] = list of neighbors
    const queue = [start]
    let head = 0 // queue[head..] is what's still waiting
    const seen = new Set([start]) // mark when queued, not when popped, so nothing is queued twice
    let steps = 0

    while (head < queue.length) {
        const levelEnd = queue.length // every node at distance steps
        while (head < levelEnd) {
            const node = queue[head++]
            if (node === target) {
                return steps
            }
            for (const neighbor of graph[node]) {
                if (!seen.has(neighbor)) {
                    seen.add(neighbor)
                    queue.push(neighbor)
                }
            }
        }
        steps++
    }

    return -1 // target unreachable
}
`,Vn=`import java.util.HashSet;
import java.util.LinkedList;
import java.util.Queue;
import java.util.Set;


public int fn(int[][] graph, int start, int target) {  // graph[node] = list of neighbors
    Queue<Integer> queue = new LinkedList<>();
    queue.add(start);
    Set<Integer> seen = new HashSet<>();
    seen.add(start);  // mark when queued, not when popped, so nothing is queued twice
    int steps = 0;

    while (!queue.isEmpty()) {
        int levelSize = queue.size();  // every node at distance steps
        for (int i = 0; i < levelSize; i++) {
            int node = queue.remove();
            if (node == target) {
                return steps;
            }
            for (int neighbor : graph[node]) {
                if (!seen.contains(neighbor)) {
                    seen.add(neighbor);
                    queue.add(neighbor);
                }
            }
        }
        steps++;
    }

    return -1;  // target unreachable
}
`,Wn=`#include <queue>
#include <unordered_set>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& graph, int start, int target) {  // graph[node] = list of neighbors
    queue<int> que;
    que.push(start);
    unordered_set<int> seen = {start};  // mark when queued, not when popped, so nothing is queued twice
    int steps = 0;

    while (!que.empty()) {
        int level_size = que.size();  // every node at distance steps
        for (int i = 0; i < level_size; i++) {
            int node = que.front();
            que.pop();
            if (node == target) {
                return steps;
            }
            for (int neighbor : graph[node]) {
                if (!seen.count(neighbor)) {
                    seen.insert(neighbor);
                    que.push(neighbor);
                }
            }
        }
        steps++;
    }

    return -1;  // target unreachable
}
`,Kn=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()
    components = []

    for start in range(len(graph)):  # each unseen node starts a new component
        if start in seen:
            continue

        seen.add(start)
        stack = [start]
        size = 0  # TODO: or whatever each component reports

        while stack:
            node = stack.pop()
            size += 1
            for neighbor in graph[node]:
                if neighbor not in seen:
                    seen.add(neighbor)
                    stack.append(neighbor)

        components.append(size)

    return components  # len() = number of components, max() = largest
`,Un=`const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
    const seen = new Set()
    const components = []

    for (let start = 0; start < graph.length; start++) { // each unseen node starts a new component
        if (seen.has(start)) {
            continue
        }

        seen.add(start)
        const stack = [start]
        let size = 0 // TODO: or whatever each component reports

        while (stack.length) {
            const node = stack.pop()
            size++
            for (const neighbor of graph[node]) {
                if (!seen.has(neighbor)) {
                    seen.add(neighbor)
                    stack.push(neighbor)
                }
            }
        }

        components.push(size)
    }

    return components // length = number of components, Math.max(...) = largest
}
`,Qn=`import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;
import java.util.Stack;


public List<Integer> fn(int[][] graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    Set<Integer> seen = new HashSet<>();
    List<Integer> components = new ArrayList<>();

    for (int start = 0; start < graph.length; start++) {  // each unseen node starts a new component
        if (seen.contains(start)) {
            continue;
        }

        seen.add(start);
        Stack<Integer> stack = new Stack<>();
        stack.push(start);
        int size = 0;  // TODO: or whatever each component reports

        while (!stack.isEmpty()) {
            int node = stack.pop();
            size++;
            for (int neighbor : graph[node]) {
                if (!seen.contains(neighbor)) {
                    seen.add(neighbor);
                    stack.push(neighbor);
                }
            }
        }

        components.add(size);
    }

    return components;  // size() = number of components, max = largest
}
`,Xn=`#include <stack>
#include <unordered_set>
#include <vector>

using namespace std;


vector<int> fn(vector<vector<int>>& graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    unordered_set<int> seen;
    vector<int> components;

    for (int start = 0; start < (int)graph.size(); start++) {  // each unseen node starts a new component
        if (seen.count(start)) {
            continue;
        }

        seen.insert(start);
        stack<int> stk;
        stk.push(start);
        int size = 0;  // TODO: or whatever each component reports

        while (!stk.empty()) {
            int node = stk.top();
            stk.pop();
            size++;
            for (int neighbor : graph[node]) {
                if (!seen.count(neighbor)) {
                    seen.insert(neighbor);
                    stk.push(neighbor);
                }
            }
        }

        components.push_back(size);
    }

    return components;  // size() = number of components, max element = largest
}
`,$n=`def fn(graph):  # graph[node] = list of neighbors, nodes 0..n-1
    seen = set()

    def dfs(node):  # returns the size of node's component
        size = 1  # TODO: or whatever each component reports
        for neighbor in graph[node]:
            if neighbor not in seen:
                seen.add(neighbor)
                size += dfs(neighbor)
        return size

    components = []
    for start in range(len(graph)):  # each unseen node starts a new component
        if start not in seen:
            seen.add(start)
            components.append(dfs(start))

    return components  # len() = number of components, max() = largest
`,Zn=`const fn = (graph) => { // graph[node] = list of neighbors, nodes 0..n-1
    const seen = new Set()

    const dfs = (node) => { // returns the size of node's component
        let size = 1 // TODO: or whatever each component reports
        for (const neighbor of graph[node]) {
            if (!seen.has(neighbor)) {
                seen.add(neighbor)
                size += dfs(neighbor)
            }
        }
        return size
    }

    const components = []
    for (let start = 0; start < graph.length; start++) { // each unseen node starts a new component
        if (!seen.has(start)) {
            seen.add(start)
            components.push(dfs(start))
        }
    }

    return components // length = number of components, Math.max(...) = largest
}
`,ne=`import java.util.ArrayList;
import java.util.HashSet;
import java.util.List;
import java.util.Set;


public List<Integer> fn(int[][] graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    Set<Integer> seen = new HashSet<>();
    List<Integer> components = new ArrayList<>();

    for (int start = 0; start < graph.length; start++) {  // each unseen node starts a new component
        if (!seen.contains(start)) {
            seen.add(start);
            components.add(dfs(start, graph, seen));
        }
    }

    return components;  // size() = number of components, max = largest
}

// returns the size of node's component
private int dfs(int node, int[][] graph, Set<Integer> seen) {
    int size = 1;  // TODO: or whatever each component reports
    for (int neighbor : graph[node]) {
        if (!seen.contains(neighbor)) {
            seen.add(neighbor);
            size += dfs(neighbor, graph, seen);
        }
    }
    return size;
}
`,ee=`#include <unordered_set>
#include <vector>

using namespace std;


int dfs(int node, vector<vector<int>>& graph, unordered_set<int>& seen) {  // returns the size of node's component
    int size = 1;  // TODO: or whatever each component reports
    for (int neighbor : graph[node]) {
        if (!seen.count(neighbor)) {
            seen.insert(neighbor);
            size += dfs(neighbor, graph, seen);
        }
    }
    return size;
}

vector<int> fn(vector<vector<int>>& graph) {  // graph[node] = list of neighbors, nodes 0..n-1
    unordered_set<int> seen;
    vector<int> components;

    for (int start = 0; start < (int)graph.size(); start++) {  // each unseen node starts a new component
        if (!seen.count(start)) {
            seen.insert(start);
            components.push_back(dfs(start, graph, seen));
        }
    }

    return components;  // size() = number of components, max element = largest
}
`,te=`from heapq import heappop, heappush


def dijkstra(graph: list[list[tuple[int, int]]], source: int) -> list[float]:  # graph[node] = [(neighbor, weight), ...], weights >= 0
    dist = [float('inf')] * len(graph)
    dist[source] = 0
    heap = [(0, source)]

    while heap:
        d, node = heappop(heap)

        if d > dist[node]:
            continue  # stale entry: node was already reached by a shorter path

        for neighbor, weight in graph[node]:
            if d + weight < dist[neighbor]:
                dist[neighbor] = d + weight
                heappush(heap, (dist[neighbor], neighbor))

    return dist
`,re=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
    constructor() {
        this.items = []
    }

    size() {
        return this.items.length
    }

    push(entry) {
        this.items.push(entry)
        let i = this.items.length - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (this.items[parent][0] <= this.items[i][0]) break
            this.swap(i, parent)
            i = parent
        }
    }

    pop() {
        const top = this.items[0]
        const last = this.items.pop()
        if (this.items.length > 0) {
            this.items[0] = last
            let i = 0
            while (true) {
                const left = 2 * i + 1
                const right = left + 1
                let smallest = i
                if (left < this.items.length && this.items[left][0] < this.items[smallest][0]) smallest = left
                if (right < this.items.length && this.items[right][0] < this.items[smallest][0]) smallest = right
                if (smallest === i) break
                this.swap(i, smallest)
                i = smallest
            }
        }
        return top
    }

    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]]
    }
}


const dijkstra = (graph, source) => { // graph[node] = [[neighbor, weight], ...], weights >= 0
    const dist = new Array(graph.length).fill(Infinity)
    dist[source] = 0
    const heap = new MinHeap()
    heap.push([0, source])

    while (heap.size() > 0) {
        const [d, node] = heap.pop()

        if (d > dist[node]) {
            continue // stale entry: node was already reached by a shorter path
        }

        for (const [neighbor, weight] of graph[node]) {
            if (d + weight < dist[neighbor]) {
                dist[neighbor] = d + weight
                heap.push([dist[neighbor], neighbor])
            }
        }
    }

    return dist
}
`,ie=`import java.util.Arrays;
import java.util.List;
import java.util.PriorityQueue;


// graph.get(node) = [{neighbor, weight}, ...], weights >= 0
public int[] dijkstra(List<List<int[]>> graph, int source) {
    final int INF = Integer.MAX_VALUE;
    int[] dist = new int[graph.size()];
    Arrays.fill(dist, INF);
    dist[source] = 0;

    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));  // {distance, node}
    heap.offer(new int[]{0, source});

    while (!heap.isEmpty()) {
        int[] top = heap.poll();
        int d = top[0];
        int node = top[1];

        if (d > dist[node]) {
            continue;  // stale entry: node was already reached by a shorter path
        }

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int weight = edge[1];

            if (d + weight < dist[neighbor]) {  // d is always finite here, so no overflow
                dist[neighbor] = d + weight;
                heap.offer(new int[]{dist[neighbor], neighbor});
            }
        }
    }

    return dist;
}
`,se=`#include <climits>
#include <functional>
#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<int> dijkstra(vector<vector<pair<int, int>>>& graph, int source) {  // graph[node] = {(neighbor, weight), ...}, weights >= 0
    vector<int> dist(graph.size(), INT_MAX);
    dist[source] = 0;
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;
    heap.push({0, source});

    while (!heap.empty()) {
        auto [d, node] = heap.top();
        heap.pop();

        if (d > dist[node]) {
            continue;  // stale entry: node was already reached by a shorter path
        }

        for (auto [neighbor, weight] : graph[node]) {
            if (d + weight < dist[neighbor]) {  // d is always finite here, so no overflow
                dist[neighbor] = d + weight;
                heap.push({dist[neighbor], neighbor});
            }
        }
    }

    return dist;
}
`,oe=`from collections import deque


def topological_sort(n: int, graph: list[list[int]]) -> list[int]:  # graph[node] = nodes it points to
    indegree = [0] * n  # edges coming into each node
    for node in range(n):
        for neighbor in graph[node]:
            indegree[neighbor] += 1

    queue = deque(node for node in range(n) if indegree[node] == 0)
    order = []

    while queue:
        node = queue.popleft()
        order.append(node)

        for neighbor in graph[node]:
            indegree[neighbor] -= 1
            if indegree[neighbor] == 0:  # everything pointing at it is already placed
                queue.append(neighbor)

    return order if len(order) == n else []  # shorter means a cycle blocked some nodes
`,ae=`const kahnTopologicalSort = (n, graph) => { // graph[node] = nodes it points to
    const indegree = new Array(n).fill(0) // edges coming into each node
    for (let node = 0; node < n; node++) {
        for (const neighbor of graph[node]) {
            indegree[neighbor]++
        }
    }

    const queue = []
    let head = 0 // queue[head..] is what's still waiting
    for (let node = 0; node < n; node++) {
        if (indegree[node] === 0) {
            queue.push(node)
        }
    }
    const order = []

    while (head < queue.length) {
        const node = queue[head++]
        order.push(node)

        for (const neighbor of graph[node]) {
            indegree[neighbor]--
            if (indegree[neighbor] === 0) { // everything pointing at it is already placed
                queue.push(neighbor)
            }
        }
    }

    return order.length === n ? order : [] // shorter means a cycle blocked some nodes
}
`,le=`import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;


// graph.get(node) = nodes it points to
public static List<Integer> topologicalSort(int n, List<List<Integer>> graph) {
    int[] indegree = new int[n];  // edges coming into each node
    for (int node = 0; node < n; node++) {
        for (int neighbor : graph.get(node)) {
            indegree[neighbor]++;
        }
    }

    Queue<Integer> queue = new LinkedList<>();
    for (int node = 0; node < n; node++) {
        if (indegree[node] == 0) {
            queue.offer(node);
        }
    }
    List<Integer> order = new ArrayList<>();

    while (!queue.isEmpty()) {
        int node = queue.poll();
        order.add(node);

        for (int neighbor : graph.get(node)) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) {  // everything pointing at it is already placed
                queue.offer(neighbor);
            }
        }
    }

    return order.size() == n ? order : new ArrayList<>();  // shorter means a cycle blocked some nodes
}
`,ce=`#include <queue>
#include <vector>

using namespace std;


vector<int> topological_sort(int n, vector<vector<int>>& graph) {  // graph[node] = nodes it points to
    vector<int> indegree(n, 0);  // edges coming into each node
    for (int node = 0; node < n; node++) {
        for (int neighbor : graph[node]) {
            indegree[neighbor]++;
        }
    }

    queue<int> que;
    for (int node = 0; node < n; node++) {
        if (indegree[node] == 0) {
            que.push(node);
        }
    }
    vector<int> order;

    while (!que.empty()) {
        int node = que.front();
        que.pop();
        order.push_back(node);

        for (int neighbor : graph[node]) {
            indegree[neighbor]--;
            if (indegree[neighbor] == 0) {  // everything pointing at it is already placed
                que.push(neighbor);
            }
        }
    }

    return (int)order.size() == n ? order : vector<int>();  // shorter means a cycle blocked some nodes
}
`,de=`def kruskal(n: int, edges: list[tuple[int, int, int]]) -> list[tuple[int, int, int]]:  # edges = [(u, v, weight), ...]
    uf = UnionFind(n)
    mst = []

    for u, v, weight in sorted(edges, key=lambda edge: edge[2]):  # cheapest first
        if not uf.connected(u, v):  # skip edges that would close a cycle
            uf.union(u, v)
            mst.append((u, v, weight))

    return mst
`,ue=`const kruskalMst = (n, edges) => { // edges = [[u, v, weight], ...]
    const uf = new UnionFind(n)
    const mst = []

    for (const [u, v, weight] of [...edges].sort((a, b) => a[2] - b[2])) { // cheapest first
        if (!uf.connected(u, v)) { // skip edges that would close a cycle
            uf.union(u, v)
            mst.push([u, v, weight])
        }
    }

    return mst
}
`,he=`import java.util.ArrayList;
import java.util.List;


// edges = [{u, v, weight}, ...]
public List<int[]> kruskal(int n, List<int[]> edges) {
    UnionFind uf = new UnionFind(n);
    List<int[]> mst = new ArrayList<>();

    List<int[]> sorted = new ArrayList<>(edges);
    sorted.sort((a, b) -> Integer.compare(a[2], b[2]));  // cheapest first

    for (int[] edge : sorted) {
        int u = edge[0];
        int v = edge[1];

        if (!uf.connected(u, v)) {  // skip edges that would close a cycle
            uf.union(u, v);
            mst.add(edge);
        }
    }

    return mst;
}
`,fe=`#include <algorithm>
#include <tuple>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> kruskal(int n, vector<tuple<int, int, int>>& edges) {  // edges = {(u, v, weight), ...}
    UnionFind uf(n);
    vector<tuple<int, int, int>> mst;

    vector<tuple<int, int, int>> sorted_edges = edges;
    sort(sorted_edges.begin(), sorted_edges.end(), [](const auto& a, const auto& b) {
        return get<2>(a) < get<2>(b);  // cheapest first
    });

    for (auto& [u, v, weight] : sorted_edges) {
        if (!uf.connected(u, v)) {  // skip edges that would close a cycle
            uf.unionSets(u, v);
            mst.emplace_back(u, v, weight);
        }
    }

    return mst;
}
`,pe=`from collections import deque


def fn(grid):
    rows, cols = len(grid), len(grid[0])
    dist = [[-1] * cols for _ in range(rows)]  # -1 = not reached yet
    queue = deque()

    for r in range(rows):  # every source starts at distance 0, all queued before the first pop
        for c in range(cols):
            if IS_SOURCE:  # e.g. grid[r][c] == 2
                dist[r][c] = 0
                queue.append((r, c))

    while queue:
        r, c = queue.popleft()
        for nr, nc in ((r + 1, c), (r - 1, c), (r, c + 1), (r, c - 1)):
            if not (0 <= nr < rows and 0 <= nc < cols) or dist[nr][nc] != -1:
                continue
            if CAN_ENTER:  # e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1
                queue.append((nr, nc))

    return dist
`,ge=`const fn = (grid) => {
    const rows = grid.length
    const cols = grid[0].length
    const dist = Array.from({ length: rows }, () => new Array(cols).fill(-1)) // -1 = not reached yet
    const queue = []
    let head = 0 // queue[head..] is what's still waiting

    for (let r = 0; r < rows; r++) { // every source starts at distance 0, all queued before the first pop
        for (let c = 0; c < cols; c++) {
            if (IS_SOURCE) { // e.g. grid[r][c] === 2
                dist[r][c] = 0
                queue.push([r, c])
            }
        }
    }

    while (head < queue.length) {
        const [r, c] = queue[head++]
        for (const [nr, nc] of [[r + 1, c], [r - 1, c], [r, c + 1], [r, c - 1]]) {
            if (!(nr >= 0 && nr < rows && nc >= 0 && nc < cols) || dist[nr][nc] !== -1) {
                continue
            }
            if (CAN_ENTER) { // e.g. grid[nr][nc] === 1
                dist[nr][nc] = dist[r][c] + 1
                queue.push([nr, nc])
            }
        }
    }

    return dist
}
`,me=`import java.util.Arrays;
import java.util.LinkedList;
import java.util.Queue;


public int[][] fn(int[][] grid) {
    int rows = grid.length;
    int cols = grid[0].length;
    int[][] dist = new int[rows][cols];  // -1 = not reached yet
    Queue<int[]> queue = new LinkedList<>();
    int[][] directions = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    for (int r = 0; r < rows; r++) {  // every source starts at distance 0, all queued before the first pop
        Arrays.fill(dist[r], -1);
        for (int c = 0; c < cols; c++) {
            if (IS_SOURCE) {  // e.g. grid[r][c] == 2
                dist[r][c] = 0;
                queue.offer(new int[]{r, c});
            }
        }
    }

    while (!queue.isEmpty()) {
        int[] cell = queue.remove();
        int r = cell[0];
        int c = cell[1];
        for (int[] d : directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (nr < 0 || nr >= rows || nc < 0 || nc >= cols || dist[nr][nc] != -1) {
                continue;
            }
            if (CAN_ENTER) {  // e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1;
                queue.offer(new int[]{nr, nc});
            }
        }
    }

    return dist;
}
`,we=`#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<vector<int>> fn(vector<vector<int>>& grid) {
    int rows = grid.size();
    int cols = grid[0].size();
    vector<vector<int>> dist(rows, vector<int>(cols, -1));  // -1 = not reached yet
    queue<pair<int, int>> que;

    for (int r = 0; r < rows; r++) {  // every source starts at distance 0, all queued before the first pop
        for (int c = 0; c < cols; c++) {
            if (IS_SOURCE) {  // e.g. grid[r][c] == 2
                dist[r][c] = 0;
                que.push({r, c});
            }
        }
    }

    int directions[4][2] = {{1, 0}, {-1, 0}, {0, 1}, {0, -1}};

    while (!que.empty()) {
        auto [r, c] = que.front();
        que.pop();
        for (auto& d : directions) {
            int nr = r + d[0];
            int nc = c + d[1];
            if (!(0 <= nr && nr < rows && 0 <= nc && nc < cols) || dist[nr][nc] != -1) {
                continue;
            }
            if (CAN_ENTER) {  // e.g. grid[nr][nc] == 1
                dist[nr][nc] = dist[r][c] + 1;
                que.push({nr, nc});
            }
        }
    }

    return dist;
}
`,be=`from heapq import heappop, heappush


def prim(n: int, graph: list[list[tuple[int, int]]]) -> list[tuple[int, int, int]]:  # graph[node] = [(neighbor, weight), ...], undirected
    in_tree = [False] * n
    heap = [(0, 0, -1)]  # (weight, node, parent); grow the tree from node 0
    mst = []

    while heap:
        weight, node, parent = heappop(heap)

        if in_tree[node]:
            continue  # already joined by a cheaper edge

        in_tree[node] = True
        if parent != -1:
            mst.append((parent, node, weight))

        for neighbor, edge_weight in graph[node]:
            if not in_tree[neighbor]:
                heappush(heap, (edge_weight, neighbor, node))

    return mst
`,ve=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
    constructor() {
        this.items = []
    }

    size() {
        return this.items.length
    }

    push(entry) {
        this.items.push(entry)
        let i = this.items.length - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (this.items[parent][0] <= this.items[i][0]) break
            this.swap(i, parent)
            i = parent
        }
    }

    pop() {
        const top = this.items[0]
        const last = this.items.pop()
        if (this.items.length > 0) {
            this.items[0] = last
            let i = 0
            while (true) {
                const left = 2 * i + 1
                const right = left + 1
                let smallest = i
                if (left < this.items.length && this.items[left][0] < this.items[smallest][0]) smallest = left
                if (right < this.items.length && this.items[right][0] < this.items[smallest][0]) smallest = right
                if (smallest === i) break
                this.swap(i, smallest)
                i = smallest
            }
        }
        return top
    }

    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]]
    }
}


const prim = (n, graph) => { // graph[node] = [[neighbor, weight], ...], undirected
    const inTree = new Array(n).fill(false)
    const heap = new MinHeap()
    heap.push([0, 0, -1]) // [weight, node, parent]; grow the tree from node 0
    const mst = []

    while (heap.size() > 0) {
        const [weight, node, parent] = heap.pop()

        if (inTree[node]) {
            continue // already joined by a cheaper edge
        }

        inTree[node] = true
        if (parent !== -1) {
            mst.push([parent, node, weight])
        }

        for (const [neighbor, edgeWeight] of graph[node]) {
            if (!inTree[neighbor]) {
                heap.push([edgeWeight, neighbor, node])
            }
        }
    }

    return mst
}
`,ke=`import java.util.ArrayList;
import java.util.List;
import java.util.PriorityQueue;


// graph.get(node) = [{neighbor, weight}, ...], undirected; returns edges as {parent, node, weight}
public List<int[]> prim(int n, List<List<int[]>> graph) {
    boolean[] inTree = new boolean[n];
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));  // {weight, node, parent}
    heap.offer(new int[]{0, 0, -1});  // grow the tree from node 0
    List<int[]> mst = new ArrayList<>();

    while (!heap.isEmpty()) {
        int[] top = heap.poll();
        int weight = top[0];
        int node = top[1];
        int parent = top[2];

        if (inTree[node]) {
            continue;  // already joined by a cheaper edge
        }

        inTree[node] = true;
        if (parent != -1) {
            mst.add(new int[]{parent, node, weight});
        }

        for (int[] edge : graph.get(node)) {
            int neighbor = edge[0];
            int edgeWeight = edge[1];
            if (!inTree[neighbor]) {
                heap.offer(new int[]{edgeWeight, neighbor, node});
            }
        }
    }

    return mst;
}
`,xe=`#include <functional>
#include <queue>
#include <tuple>
#include <utility>
#include <vector>

using namespace std;


vector<tuple<int, int, int>> prim(int n, vector<vector<pair<int, int>>>& graph) {  // graph[node] = {(neighbor, weight), ...}, undirected
    vector<bool> in_tree(n, false);
    priority_queue<tuple<int, int, int>, vector<tuple<int, int, int>>, greater<tuple<int, int, int>>> heap;
    heap.push({0, 0, -1});  // (weight, node, parent); grow the tree from node 0
    vector<tuple<int, int, int>> mst;

    while (!heap.empty()) {
        auto [weight, node, parent] = heap.top();
        heap.pop();

        if (in_tree[node]) {
            continue;  // already joined by a cheaper edge
        }

        in_tree[node] = true;
        if (parent != -1) {
            mst.emplace_back(parent, node, weight);
        }

        for (auto [neighbor, edge_weight] : graph[node]) {
            if (!in_tree[neighbor]) {
                heap.push({edge_weight, neighbor, node});
            }
        }
    }

    return mst;
}
`,ye=`def fn(nums):  # Jump Game: can you reach the last index?
    farthest = 0

    for i, jump in enumerate(nums):
        if i > farthest:
            return False  # stuck: nothing reachable gets to i
        farthest = max(farthest, i + jump)

    return True
`,_e=`const fn = (nums) => { // Jump Game: can you reach the last index?
    let farthest = 0

    for (let i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i])
    }

    return true
}
`,Le=`public boolean fn(int[] nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;

    for (int i = 0; i < nums.length; i++) {
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = Math.max(farthest, i + nums[i]);
    }

    return true;
}
`,Se=`#include <algorithm>
#include <vector>

using namespace std;


bool fn(vector<int>& nums) {  // Jump Game: can you reach the last index?
    int farthest = 0;

    for (int i = 0; i < (int)nums.size(); i++) {
        int jump = nums[i];
        if (i > farthest) {
            return false;  // stuck: nothing reachable gets to i
        }
        farthest = max(farthest, i + jump);
    }

    return true;
}
`,Ae=`from collections import defaultdict


def fn(arr, k):
    prefix_counts = defaultdict(int)  # prefix sum -> how many times seen
    prefix_counts[0] = 1  # the empty prefix
    prefix = 0
    ans = 0

    for num in arr:
        prefix += num  # TODO: or whatever running value the problem uses
        ans += prefix_counts[prefix - k]  # subarrays ending here that sum to k
        prefix_counts[prefix] += 1

    return ans
`,Te=`const fn = (arr, k) => {
    const prefixCounts = new Map() // prefix sum -> how many times seen
    prefixCounts.set(0, 1) // the empty prefix
    let prefix = 0
    let ans = 0

    for (const num of arr) {
        prefix += num // TODO: or whatever running value the problem uses
        ans += prefixCounts.get(prefix - k) || 0 // subarrays ending here that sum to k
        prefixCounts.set(prefix, (prefixCounts.get(prefix) || 0) + 1)
    }

    return ans
}
`,Ne=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    Map<Integer, Integer> prefixCounts = new HashMap<>();  // prefix sum -> how many times seen
    prefixCounts.put(0, 1);  // the empty prefix
    int prefix = 0;
    int ans = 0;

    for (int num : arr) {
        prefix += num;  // TODO: or whatever running value the problem uses
        ans += prefixCounts.getOrDefault(prefix - k, 0);  // subarrays ending here that sum to k
        prefixCounts.merge(prefix, 1, Integer::sum);
    }

    return ans;
}
`,Pe=`#include <vector>
#include <unordered_map>

using namespace std;


int fn(vector<int>& arr, int k) {
    unordered_map<int, int> prefix_counts;  // prefix sum -> how many times seen
    prefix_counts[0] = 1;  // the empty prefix
    int prefix = 0;
    int ans = 0;

    for (int num : arr) {
        prefix += num;  // TODO: or whatever running value the problem uses
        ans += prefix_counts[prefix - k];  // subarrays ending here that sum to k
        prefix_counts[prefix]++;
    }

    return ans;
}
`,je=`def fn(arr, target):
    counts = {}  # value -> occurrences so far
    ans = 0

    for num in arr:
        ans += counts.get(target - num, 0)  # pairs with an earlier value that sum to target
        counts[num] = counts.get(num, 0) + 1

    return ans
`,Me=`const fn = (arr, target) => {
    const counts = new Map() // value -> occurrences so far
    let ans = 0

    for (const num of arr) {
        ans += counts.get(target - num) || 0 // pairs with an earlier value that sum to target
        counts.set(num, (counts.get(num) || 0) + 1)
    }

    return ans
}
`,Ie=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int target) {
    Map<Integer, Integer> counts = new HashMap<>();  // value -> occurrences so far
    int ans = 0;

    for (int num : arr) {
        ans += counts.getOrDefault(target - num, 0);  // pairs with an earlier value that sum to target
        counts.merge(num, 1, Integer::sum);
    }

    return ans;
}
`,Ee=`#include <unordered_map>
#include <vector>

using namespace std;


int fn(vector<int>& arr, int target) {
    unordered_map<int, int> counts;  // value -> occurrences so far
    int ans = 0;

    for (int num : arr) {
        auto it = counts.find(target - num);
        if (it != counts.end()) {
            ans += it->second;  // pairs with an earlier value that sum to target
        }
        counts[num]++;
    }

    return ans;
}
`,Oe=`from collections import defaultdict


def fn(s):
    counts = defaultdict(int)  # char -> occurrences in s[left..right]
    left = 0
    ans = 0

    for right, char in enumerate(s):
        counts[char] += 1

        while WINDOW_INVALID:  # e.g. counts[char] > 1 for no repeats
            counts[s[left]] -= 1
            left += 1

        ans = max(ans, right - left + 1)

    return ans
`,qe=`function fn(s) {
    const counts = new Map() // char -> occurrences in s[left..right]
    let left = 0
    let ans = 0

    for (let right = 0; right < s.length; right++) {
        const char = s[right]
        counts.set(char, (counts.get(char) || 0) + 1)

        while (WINDOW_INVALID) { // e.g. counts.get(char) > 1 for no repeats
            counts.set(s[left], counts.get(s[left]) - 1)
            left += 1
        }

        ans = Math.max(ans, right - left + 1)
    }

    return ans
}
`,ze=`import java.util.HashMap;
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
`,De=`#include <algorithm>
#include <string>
#include <unordered_map>

using namespace std;


int fn(string s) {
    unordered_map<char, int> counts;  // char -> occurrences in s[left..right]
    int left = 0;
    int ans = 0;

    for (int right = 0; right < (int)s.size(); right++) {
        char ch = s[right];
        counts[ch]++;

        while (WINDOW_INVALID) {  // e.g. counts[ch] > 1 for no repeats
            counts[s[left]]--;
            left++;
        }

        ans = max(ans, right - left + 1);
    }

    return ans;
}
`,Ce=`from heapq import heappop, heappush


def fn(arr, k):
    heap = []  # min-heap of the k best so far; heap[0] is the weakest of them

    for num in arr:
        heappush(heap, (PRIORITY, num))  # e.g. num, a frequency, or -distance
        if len(heap) > k:
            heappop(heap)  # drop the weakest so k remain

    return [num for _, num in heap]
`,Je=`class MinHeap { // entries are arrays ordered by entry[0], like Python's heapq tuples
    constructor() {
        this.items = []
    }

    size() {
        return this.items.length
    }

    push(entry) {
        this.items.push(entry)
        let i = this.items.length - 1
        while (i > 0) {
            const parent = (i - 1) >> 1
            if (this.items[parent][0] <= this.items[i][0]) break
            this.swap(i, parent)
            i = parent
        }
    }

    pop() {
        const top = this.items[0]
        const last = this.items.pop()
        if (this.items.length > 0) {
            this.items[0] = last
            let i = 0
            while (true) {
                const left = 2 * i + 1
                const right = left + 1
                let smallest = i
                if (left < this.items.length && this.items[left][0] < this.items[smallest][0]) smallest = left
                if (right < this.items.length && this.items[right][0] < this.items[smallest][0]) smallest = right
                if (smallest === i) break
                this.swap(i, smallest)
                i = smallest
            }
        }
        return top
    }

    swap(a, b) {
        [this.items[a], this.items[b]] = [this.items[b], this.items[a]]
    }
}


const fn = (arr, k) => {
    const heap = new MinHeap() // the k best so far; the root is the weakest of them

    for (const num of arr) {
        heap.push([PRIORITY, num]) // e.g. num, a frequency, or -distance
        if (heap.size() > k) {
            heap.pop() // drop the weakest so k remain
        }
    }

    return heap.items.map(([, num]) => num)
}
`,Re=`import java.util.PriorityQueue;


public int[] fn(int[] arr, int k) {
    // min-heap of {priority, num}: the k best so far; heap.peek() is the weakest of them
    PriorityQueue<int[]> heap = new PriorityQueue<>((a, b) -> Integer.compare(a[0], b[0]));

    for (int num : arr) {
        heap.offer(new int[]{PRIORITY, num});  // e.g. num, a frequency, or -distance
        if (heap.size() > k) {
            heap.poll();  // drop the weakest so k remain
        }
    }

    int[] ans = new int[heap.size()];
    int i = 0;
    for (int[] entry : heap) {
        ans[i++] = entry[1];
    }

    return ans;
}
`,Be=`#include <functional>
#include <queue>
#include <utility>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    priority_queue<pair<int, int>, vector<pair<int, int>>, greater<pair<int, int>>> heap;  // min-heap of the k best so far; heap.top() is the weakest of them

    for (int num : arr) {
        heap.push({PRIORITY, num});  // e.g. num, a frequency, or -distance
        if ((int)heap.size() > k) {
            heap.pop();  // drop the weakest so k remain
        }
    }

    vector<int> ans;
    while (!heap.empty()) {
        ans.push_back(heap.top().second);
        heap.pop();
    }
    return ans;
}
`,Fe=`from heapq import heappop, heappush


def fn(lists):
    heap = []
    for i, node in enumerate(lists):
        if node:
            heappush(heap, (node.val, i, node))

    dummy = ListNode()
    tail = dummy

    while heap:
        _, i, node = heappop(heap)
        tail.next = node
        tail = tail.next
        if node.next:
            heappush(heap, (node.next.val, i, node.next))

    return dummy.next
`,Ge=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
const fn = (lists) => {
    const heap = new MinPriorityQueue((node) => node.val)
    for (const node of lists) {
        if (node) heap.enqueue(node)
    }

    const dummy = new ListNode()
    let tail = dummy

    while (!heap.isEmpty()) {
        const node = heap.dequeue()
        tail.next = node
        tail = tail.next
        if (node.next) heap.enqueue(node.next)
    }

    return dummy.next
}
`,Ye=`import java.util.Comparator;
import java.util.PriorityQueue;


public ListNode fn(ListNode[] lists) {
    PriorityQueue<ListNode> heap = new PriorityQueue<>(Comparator.comparingInt(n -> n.val));
    for (ListNode node : lists) {
        if (node != null) heap.offer(node);
    }

    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;

    while (!heap.isEmpty()) {
        ListNode node = heap.poll();
        tail.next = node;
        tail = tail.next;
        if (node.next != null) heap.offer(node.next);
    }

    return dummy.next;
}
`,He=`#include <queue>
#include <vector>

using namespace std;


ListNode* fn(vector<ListNode*>& lists) {
    auto cmp = [](ListNode* a, ListNode* b) { return a->val > b->val; };
    priority_queue<ListNode*, vector<ListNode*>, decltype(cmp)> heap(cmp);

    for (ListNode* node : lists) {
        if (node) heap.push(node);
    }

    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (!heap.empty()) {
        ListNode* node = heap.top();
        heap.pop();
        tail->next = node;
        tail = tail->next;
        if (node->next) heap.push(node->next);
    }

    return dummy.next;
}
`,Ve=`from heapq import heappop, heappush


class MedianFinder:
    def __init__(self):
        self.low = []  # lower half, as a max-heap (values negated)
        self.high = []  # upper half, as a min-heap

    def add_num(self, num):
        heappush(self.low, -num)
        heappush(self.high, -heappop(self.low))  # move low's largest up so every low <= every high

        if len(self.high) > len(self.low):  # keep low the same size or one larger
            heappush(self.low, -heappop(self.high))

    def find_median(self):
        if len(self.low) > len(self.high):
            return -self.low[0]
        return (-self.low[0] + self.high[0]) / 2
`,We=`// LeetCode provides MinPriorityQueue / MaxPriorityQueue
class MedianFinder {
    constructor() {
        this.low = new MaxPriorityQueue() // lower half
        this.high = new MinPriorityQueue() // upper half
    }

    addNum(num) {
        this.low.enqueue(num)
        this.high.enqueue(this.low.dequeue()) // move low's largest up so every low <= every high

        if (this.high.size() > this.low.size()) { // keep low the same size or one larger
            this.low.enqueue(this.high.dequeue())
        }
    }

    findMedian() {
        if (this.low.size() > this.high.size()) {
            return this.low.front()
        }
        return (this.low.front() + this.high.front()) / 2
    }
}
`,Ke=`import java.util.Collections;
import java.util.PriorityQueue;


class MedianFinder {
    private final PriorityQueue<Integer> low;   // lower half, as a max-heap
    private final PriorityQueue<Integer> high;  // upper half, as a min-heap

    public MedianFinder() {
        this.low = new PriorityQueue<>(Collections.reverseOrder());
        this.high = new PriorityQueue<>();
    }

    public void addNum(int num) {
        low.offer(num);
        high.offer(low.poll());  // move low's largest up so every low <= every high

        if (high.size() > low.size()) {  // keep low the same size or one larger
            low.offer(high.poll());
        }
    }

    public double findMedian() {
        if (low.size() > high.size()) {
            return low.peek();
        }
        return (low.peek() + high.peek()) / 2.0;
    }
}
`,Ue=`#include <functional>
#include <queue>
#include <vector>

using namespace std;


class MedianFinder {
private:
    priority_queue<int> low;  // lower half, as a max-heap
    priority_queue<int, vector<int>, greater<int>> high;  // upper half, as a min-heap

public:
    void addNum(int num) {
        low.push(num);
        high.push(low.top());  // move low's largest up so every low <= every high
        low.pop();

        if (high.size() > low.size()) {  // keep low the same size or one larger
            low.push(high.top());
            high.pop();
        }
    }

    double findMedian() {
        if (low.size() > high.size()) {
            return low.top();
        }
        return (low.top() + high.top()) / 2.0;
    }
};
`,Qe=`def fn(intervals):
    intervals.sort(key=lambda x: x[1])  # by end: finishing first leaves the most room
    kept = 0
    last_end = float('-inf')

    for start, end in intervals:
        if start >= last_end:  # no overlap with the last kept one; use > when touching counts as overlap
            kept += 1
            last_end = end

    return len(intervals) - kept  # fewest removals; return kept for arrows or the longest chain
`,Xe=`const fn = (intervals) => {
    intervals.sort((a, b) => a[1] - b[1]) // by end: finishing first leaves the most room
    let kept = 0
    let lastEnd = -Infinity

    for (const [start, end] of intervals) {
        if (start >= lastEnd) { // no overlap with the last kept one; use > when touching counts as overlap
            kept += 1
            lastEnd = end
        }
    }

    return intervals.length - kept // fewest removals; return kept for arrows or the longest chain
}
`,$e=`import java.util.Arrays;


public int fn(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[1], b[1]));  // by end: finishing first leaves the most room
    int kept = 0;
    long lastEnd = Long.MIN_VALUE;

    for (int[] interval : intervals) {
        if (interval[0] >= lastEnd) {  // no overlap with the last kept one; use > when touching counts as overlap
            kept++;
            lastEnd = interval[1];
        }
    }

    return intervals.length - kept;  // fewest removals; return kept for arrows or the longest chain
}
`,Ze=`#include <algorithm>
#include <climits>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end(), [](const vector<int>& a, const vector<int>& b) {
        return a[1] < b[1];  // by end: finishing first leaves the most room
    });
    int kept = 0;
    long long last_end = LLONG_MIN;

    for (const auto& interval : intervals) {
        if (interval[0] >= last_end) {  // no overlap with the last kept one; use > when touching counts as overlap
            kept++;
            last_end = interval[1];
        }
    }

    return (int)intervals.size() - kept;  // fewest removals; return kept for arrows or the longest chain
}
`,nt=`def fn(intervals):
    events = []
    for start, end in intervals:
        events.append((start, 1))  # one more active; use a weight, e.g. passengers, if each counts for more
        events.append((end, -1))  # one fewer active; use end + 1 when ends are inclusive

    events.sort()  # at equal times -1 comes first: an end frees its slot for a start at the same time
    active = 0
    best = 0

    for _, delta in events:
        active += delta
        best = max(best, active)

    return best
`,et=`const fn = (intervals) => {
    const events = []
    for (const [start, end] of intervals) {
        events.push([start, 1]) // one more active; use a weight, e.g. passengers, if each counts for more
        events.push([end, -1]) // one fewer active; use end + 1 when ends are inclusive
    }

    events.sort((a, b) => a[0] - b[0] || a[1] - b[1]) // at equal times -1 comes first: an end frees its slot
    let active = 0
    let best = 0

    for (const [, delta] of events) {
        active += delta
        best = Math.max(best, active)
    }

    return best
}
`,tt=`import java.util.ArrayList;
import java.util.List;


public int fn(int[][] intervals) {
    List<int[]> events = new ArrayList<>();
    for (int[] interval : intervals) {
        events.add(new int[]{interval[0], 1});  // one more active; use a weight, e.g. passengers, if each counts for more
        events.add(new int[]{interval[1], -1});  // one fewer active; use end + 1 when ends are inclusive
    }

    // at equal times -1 comes first: an end frees its slot for a start at the same time
    events.sort((a, b) -> a[0] != b[0] ? Integer.compare(a[0], b[0]) : Integer.compare(a[1], b[1]));
    int active = 0;
    int best = 0;

    for (int[] event : events) {
        active += event[1];
        best = Math.max(best, active);
    }

    return best;
}
`,rt=`#include <algorithm>
#include <utility>
#include <vector>

using namespace std;


int fn(vector<vector<int>>& intervals) {
    vector<pair<int, int>> events;
    for (const auto& interval : intervals) {
        events.push_back({interval[0], 1});  // one more active; use a weight, e.g. passengers, if each counts for more
        events.push_back({interval[1], -1});  // one fewer active; use end + 1 when ends are inclusive
    }

    sort(events.begin(), events.end());  // at equal times -1 comes first: an end frees its slot
    int active = 0;
    int best = 0;

    for (const auto& [time, delta] : events) {
        active += delta;
        best = max(best, active);
    }

    return best;
}
`,it=`def fn(head):
    slow = head
    fast = head

    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next
        # TODO: per-step check, e.g. slow is fast means there's a cycle

    return slow  # the middle node (the second one when the length is even)
`,st=`const fn = (head) => {
    let slow = head
    let fast = head

    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
        // TODO: per-step check, e.g. slow === fast means there's a cycle
    }

    return slow // the middle node (the second one when the length is even)
}
`,ot=`public ListNode fn(ListNode head) {
    ListNode slow = head;
    ListNode fast = head;

    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
        // TODO: per-step check, e.g. slow == fast means there's a cycle
    }

    return slow;  // the middle node (the second one when the length is even)
}
`,at=`using namespace std;


ListNode* fn(ListNode* head) {
    ListNode* slow = head;
    ListNode* fast = head;

    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
        // TODO: per-step check, e.g. slow == fast means there's a cycle
    }

    return slow;  // the middle node (the second one when the length is even)
}
`,lt=`def fn(l1, l2):
    dummy = ListNode()
    tail = dummy

    while l1 and l2:
        if l1.val <= l2.val:
            tail.next = l1
            l1 = l1.next
        else:
            tail.next = l2
            l2 = l2.next
        tail = tail.next

    tail.next = l1 or l2
    return dummy.next
`,ct=`const fn = (l1, l2) => {
    const dummy = new ListNode()
    let tail = dummy

    while (l1 && l2) {
        if (l1.val <= l2.val) {
            tail.next = l1
            l1 = l1.next
        } else {
            tail.next = l2
            l2 = l2.next
        }
        tail = tail.next
    }

    tail.next = l1 || l2
    return dummy.next
}
`,dt=`public ListNode fn(ListNode l1, ListNode l2) {
    ListNode dummy = new ListNode(0);
    ListNode tail = dummy;

    while (l1 != null && l2 != null) {
        if (l1.val <= l2.val) {
            tail.next = l1;
            l1 = l1.next;
        } else {
            tail.next = l2;
            l2 = l2.next;
        }
        tail = tail.next;
    }

    tail.next = (l1 != null) ? l1 : l2;
    return dummy.next;
}
`,ut=`ListNode* fn(ListNode* l1, ListNode* l2) {
    ListNode dummy(0);
    ListNode* tail = &dummy;

    while (l1 && l2) {
        if (l1->val <= l2->val) {
            tail->next = l1;
            l1 = l1->next;
        } else {
            tail->next = l2;
            l2 = l2->next;
        }
        tail = tail->next;
    }

    tail->next = l1 ? l1 : l2;
    return dummy.next;
}
`,ht=`def fn(head):
    prev = None
    curr = head

    while curr:
        nxt = curr.next
        curr.next = prev
        prev = curr
        curr = nxt

    return prev
`,ft=`const fn = (head) => {
    let prev = null
    let curr = head

    while (curr) {
        let next = curr.next
        curr.next = prev
        prev = curr
        curr = next
    }

    return prev
}
`,pt=`public ListNode fn(ListNode head) {
    ListNode curr = head;
    ListNode prev = null;

    while (curr != null) {
        ListNode nextNode = curr.next;
        curr.next = prev;
        prev = curr;
        curr = nextNode;
    }

    return prev;
}
`,gt=`ListNode* fn(ListNode* head) {
    ListNode* prev = nullptr;
    ListNode* curr = head;

    while (curr) {
        ListNode* nxt = curr->next;
        curr->next = prev;
        prev = curr;
        curr = nxt;
    }

    return prev;
}
`,mt=`def fn(head):
    if not head or not head.next:
        return

    # split: slow stops at the end of the first half
    slow, fast = head, head.next
    while fast and fast.next:
        slow = slow.next
        fast = fast.next.next

    second = slow.next
    slow.next = None

    # reverse the second half
    prev = None
    while second:
        nxt = second.next
        second.next = prev
        prev = second
        second = nxt

    # merge: alternate one node from each half
    first, second = head, prev
    while second:
        first_next, second_next = first.next, second.next
        first.next = second
        second.next = first_next
        first, second = first_next, second_next
`,wt=`const fn = (head) => {
    if (!head || !head.next) return

    // split: slow stops at the end of the first half
    let slow = head
    let fast = head.next
    while (fast && fast.next) {
        slow = slow.next
        fast = fast.next.next
    }

    let second = slow.next
    slow.next = null

    // reverse the second half
    let prev = null
    while (second) {
        const nxt = second.next
        second.next = prev
        prev = second
        second = nxt
    }

    // merge: alternate one node from each half
    let first = head
    second = prev
    while (second) {
        const firstNext = first.next
        const secondNext = second.next
        first.next = second
        second.next = firstNext
        first = firstNext
        second = secondNext
    }
}
`,bt=`public void fn(ListNode head) {
    if (head == null || head.next == null) return;

    // split: slow stops at the end of the first half
    ListNode slow = head;
    ListNode fast = head.next;
    while (fast != null && fast.next != null) {
        slow = slow.next;
        fast = fast.next.next;
    }

    ListNode second = slow.next;
    slow.next = null;

    // reverse the second half
    ListNode prev = null;
    while (second != null) {
        ListNode nxt = second.next;
        second.next = prev;
        prev = second;
        second = nxt;
    }

    // merge: alternate one node from each half
    ListNode first = head;
    second = prev;
    while (second != null) {
        ListNode firstNext = first.next;
        ListNode secondNext = second.next;
        first.next = second;
        second.next = firstNext;
        first = firstNext;
        second = secondNext;
    }
}
`,vt=`using namespace std;


void fn(ListNode* head) {
    if (!head || !head->next) return;

    // split: slow stops at the end of the first half
    ListNode* slow = head;
    ListNode* fast = head->next;
    while (fast && fast->next) {
        slow = slow->next;
        fast = fast->next->next;
    }

    ListNode* second = slow->next;
    slow->next = nullptr;

    // reverse the second half
    ListNode* prev = nullptr;
    while (second) {
        ListNode* nxt = second->next;
        second->next = prev;
        prev = second;
        second = nxt;
    }

    // merge: alternate one node from each half
    ListNode* first = head;
    second = prev;
    while (second) {
        ListNode* first_next = first->next;
        ListNode* second_next = second->next;
        first->next = second;
        second->next = first_next;
        first = first_next;
        second = second_next;
    }
}
`,kt=`def fn(matrix: list[list[int]]):
    r = len(matrix)
    c = len(matrix[0])

    main_diagonal = [matrix[i][i] for i in range(min(r, c))]
    anti_diagonal = [matrix[i][c - 1 - i] for i in range(min(r, c))]

    by_sum = [[] for _ in range(r + c - 1)]  # by_sum[d]: anti-diagonal d, every cell with i + j == d
    for i in range(r):
        for j in range(c):
            by_sum[i + j].append(matrix[i][j])  # group by i - j (offset by c - 1) for the other direction
`,xt=`const fn = (matrix) => {
    const r = matrix.length
    const c = matrix[0].length

    const mainDiagonal = Array.from({ length: Math.min(r, c) }, (_, i) => matrix[i][i])
    const antiDiagonal = Array.from({ length: Math.min(r, c) }, (_, i) => matrix[i][c - 1 - i])

    const bySum = Array.from({ length: r + c - 1 }, () => []) // bySum[d]: anti-diagonal d, every cell with i + j === d
    for (let i = 0; i < r; i++) {
        for (let j = 0; j < c; j++) {
            bySum[i + j].push(matrix[i][j]) // group by i - j (offset by c - 1) for the other direction
        }
    }
}
`,yt=`import java.util.ArrayList;
import java.util.List;


public void fn(List<List<Integer>> matrix) {
    List<Integer> mainDiagonal = new ArrayList<>();
    List<Integer> antiDiagonal = new ArrayList<>();
    int r = matrix.size();
    int c = matrix.get(0).size();

    for (int i = 0; i < Math.min(r, c); i++) {
        mainDiagonal.add(matrix.get(i).get(i));
    }

    for (int i = 0; i < Math.min(r, c); i++) {
        antiDiagonal.add(matrix.get(i).get(c - 1 - i));
    }

    List<List<Integer>> bySum = new ArrayList<>();  // bySum.get(d): anti-diagonal d, every cell with i + j == d
    for (int d = 0; d < r + c - 1; d++) {
        bySum.add(new ArrayList<>());
    }
    for (int i = 0; i < r; i++) {
        for (int j = 0; j < c; j++) {
            bySum.get(i + j).add(matrix.get(i).get(j));  // group by i - j (offset by c - 1) for the other direction
        }
    }
}
`,_t=`#include <algorithm>
#include <vector>

using namespace std;


void fn(vector<vector<int>>& matrix) {
    int r = matrix.size();
    int c = matrix[0].size();

    vector<int> main_diagonal;
    vector<int> anti_diagonal;

    for (int i = 0; i < min(r, c); ++i) {
        main_diagonal.push_back(matrix[i][i]);
        anti_diagonal.push_back(matrix[i][c - i - 1]);
    }

    vector<vector<int>> by_sum(r + c - 1);  // by_sum[d]: anti-diagonal d, every cell with i + j == d
    for (int i = 0; i < r; ++i) {
        for (int j = 0; j < c; ++j) {
            by_sum[i + j].push_back(matrix[i][j]);  // group by i - j (offset by c - 1) for the other direction
        }
    }
}
`,Lt=`def fn(matrix: list[list[int]]):
    r = len(matrix)
    c = len(matrix[0])

    transpose_tuple = zip(*matrix)
    transpose = [list(row) for row in transpose_tuple]
    rotate_left = transpose[::-1]
    rotate_right = [row[::-1] for row in transpose]
`,St=`const fn = (matrix) => {
    const r = matrix.length
    const c = matrix[0].length

    const transposeTuple = matrix[0].map((_, i) => matrix.map(row => row[i]))
    const transpose = transposeTuple.map(row => [...row])
    const rotateLeft = [...transpose].reverse() // copy first: reverse() mutates
    const rotateRight = transpose.map(row => [...row].reverse())
}
`,At=`import java.util.ArrayList;
import java.util.List;


public static void fn(List<List<Integer>> matrix) {
    List<List<Integer>> transpose = new ArrayList<>();
    List<List<Integer>> rotateLeft = new ArrayList<>();
    List<List<Integer>> rotateRight = new ArrayList<>();
    int r = matrix.size();
    int c = matrix.get(0).size();

    for (int j = 0; j < c; j++) {
        List<Integer> newRow = new ArrayList<>();

        for (int i = 0; i < r; i++) {
            newRow.add(matrix.get(i).get(j));
        }

        transpose.add(newRow);
    }

    for (int i = transpose.size() - 1; i >= 0; i--) {
        rotateLeft.add(transpose.get(i));
    }

    for (List<Integer> row : transpose) {
        List<Integer> newRow = new ArrayList<>();

        for (int i = row.size() - 1; i >= 0; i--) {
            newRow.add(row.get(i));
        }

        rotateRight.add(newRow);
    }
}
`,Tt=`#include <vector>

using namespace std;


void fn(vector<vector<int>>& matrix) {
    int r = matrix.size();
    int c = matrix[0].size();
    vector<vector<int>> transpose(c, vector<int>(r));
    vector<vector<int>> rotate_left(c, vector<int>(r));
    vector<vector<int>> rotate_right(c, vector<int>(r));

    for (int i = 0; i < r; ++i) {
        for (int j = 0; j < c; ++j) {
            transpose[j][i] = matrix[i][j];
        }
    }

    for (int i = 0; i < c; ++i) {
        for (int j = 0; j < r; ++j) {
            rotate_left[i][j] = transpose[c - i - 1][j];
        }
    }

    for (int i = 0; i < c; ++i) {
        for (int j = 0; j < r; ++j) {
            rotate_right[i][j] = transpose[i][r - j - 1];
        }
    }
}
`,Nt=`def fn(matrix):
    ans = []
    top, bottom = 0, len(matrix) - 1
    left, right = 0, len(matrix[0]) - 1

    while top <= bottom and left <= right:
        for c in range(left, right + 1):
            ans.append(matrix[top][c])
        top += 1

        for r in range(top, bottom + 1):
            ans.append(matrix[r][right])
        right -= 1

        if top <= bottom:  # a row is left
            for c in range(right, left - 1, -1):
                ans.append(matrix[bottom][c])
            bottom -= 1

        if left <= right:  # a column is left
            for r in range(bottom, top - 1, -1):
                ans.append(matrix[r][left])
            left += 1

    return ans
`,Pt=`const fn = (matrix) => {
    const ans = []
    let top = 0
    let bottom = matrix.length - 1
    let left = 0
    let right = matrix[0].length - 1

    while (top <= bottom && left <= right) {
        for (let c = left; c <= right; c++) {
            ans.push(matrix[top][c])
        }
        top += 1

        for (let r = top; r <= bottom; r++) {
            ans.push(matrix[r][right])
        }
        right -= 1

        if (top <= bottom) { // a row is left
            for (let c = right; c >= left; c--) {
                ans.push(matrix[bottom][c])
            }
            bottom -= 1
        }

        if (left <= right) { // a column is left
            for (let r = bottom; r >= top; r--) {
                ans.push(matrix[r][left])
            }
            left += 1
        }
    }

    return ans
}
`,jt=`import java.util.ArrayList;
import java.util.List;


public List<Integer> fn(int[][] matrix) {
    List<Integer> ans = new ArrayList<>();
    int top = 0;
    int bottom = matrix.length - 1;
    int left = 0;
    int right = matrix[0].length - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {
            ans.add(matrix[top][c]);
        }
        top++;

        for (int r = top; r <= bottom; r++) {
            ans.add(matrix[r][right]);
        }
        right--;

        if (top <= bottom) {  // a row is left
            for (int c = right; c >= left; c--) {
                ans.add(matrix[bottom][c]);
            }
            bottom--;
        }

        if (left <= right) {  // a column is left
            for (int r = bottom; r >= top; r--) {
                ans.add(matrix[r][left]);
            }
            left++;
        }
    }

    return ans;
}
`,Mt=`#include <vector>

using namespace std;


vector<int> fn(vector<vector<int>>& matrix) {
    vector<int> ans;
    int top = 0;
    int bottom = matrix.size() - 1;
    int left = 0;
    int right = matrix[0].size() - 1;

    while (top <= bottom && left <= right) {
        for (int c = left; c <= right; c++) {
            ans.push_back(matrix[top][c]);
        }
        top++;

        for (int r = top; r <= bottom; r++) {
            ans.push_back(matrix[r][right]);
        }
        right--;

        if (top <= bottom) {  // a row is left
            for (int c = right; c >= left; c--) {
                ans.push_back(matrix[bottom][c]);
            }
            bottom--;
        }

        if (left <= right) {  // a column is left
            for (int r = bottom; r >= top; r--) {
                ans.push_back(matrix[r][left]);
            }
            left++;
        }
    }

    return ans;
}
`,It=`def fn(s):
    def expand(lo, hi):
        while lo >= 0 and hi < len(s) and s[lo] == s[hi]:
            lo -= 1
            hi += 1
        return lo + 1, hi

    best_lo, best_hi = 0, 0

    for i in range(len(s)):
        for lo, hi in (expand(i, i), expand(i, i + 1)):  # odd-length centre, even-length centre
            if hi - lo > best_hi - best_lo:
                best_lo, best_hi = lo, hi

    return s[best_lo:best_hi]  # to count palindromes instead, add 1 for every step expand takes
`,Et=`const fn = (s) => {
    const expand = (lo, hi) => {
        while (lo >= 0 && hi < s.length && s[lo] === s[hi]) {
            lo -= 1
            hi += 1
        }
        return [lo + 1, hi]
    }

    let bestLo = 0
    let bestHi = 0

    for (let i = 0; i < s.length; i++) {
        for (const [lo, hi] of [expand(i, i), expand(i, i + 1)]) { // odd-length centre, even-length centre
            if (hi - lo > bestHi - bestLo) {
                bestLo = lo
                bestHi = hi
            }
        }
    }

    return s.slice(bestLo, bestHi) // to count palindromes instead, add 1 for every step expand takes
}
`,Ot=`public String fn(String s) {
    int bestLo = 0;
    int bestHi = 0;

    for (int i = 0; i < s.length(); i++) {
        for (int[] range : new int[][]{expand(s, i, i), expand(s, i, i + 1)}) {  // odd-length centre, even-length centre
            if (range[1] - range[0] > bestHi - bestLo) {
                bestLo = range[0];
                bestHi = range[1];
            }
        }
    }

    return s.substring(bestLo, bestHi);  // to count palindromes instead, add 1 for every step expand takes
}

private int[] expand(String s, int lo, int hi) {
    while (lo >= 0 && hi < s.length() && s.charAt(lo) == s.charAt(hi)) {
        lo--;
        hi++;
    }
    return new int[]{lo + 1, hi};
}
`,qt=`#include <string>
#include <utility>

using namespace std;


pair<int, int> expand(const string& s, int lo, int hi) {
    while (lo >= 0 && hi < (int)s.size() && s[lo] == s[hi]) {
        lo--;
        hi++;
    }
    return {lo + 1, hi};
}

string fn(string s) {
    int best_lo = 0;
    int best_hi = 0;

    for (int i = 0; i < (int)s.size(); i++) {
        for (auto [lo, hi] : {expand(s, i, i), expand(s, i, i + 1)}) {  // odd-length centre, even-length centre
            if (hi - lo > best_hi - best_lo) {
                best_lo = lo;
                best_hi = hi;
            }
        }
    }

    return s.substr(best_lo, best_hi - best_lo);  // to count palindromes instead, add 1 for every step expand takes
}
`,zt=`def fn(arr):
    prefix = [0] * (len(arr) + 1)  # prefix[i] = sum of arr[:i]

    for i, num in enumerate(arr):
        prefix[i + 1] = prefix[i] + num

    # sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
`,Dt=`const fn = (arr) => {
    const prefix = new Array(arr.length + 1).fill(0) // prefix[i] = sum of arr[0..i-1]

    for (let i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i]
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix
}
`,Ct=`public int[] fn(int[] arr) {
    int[] prefix = new int[arr.length + 1];  // prefix[i] = sum of arr[0..i-1]

    for (int i = 0; i < arr.length; i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix;
}
`,Jt=`#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    vector<int> prefix(arr.size() + 1, 0);  // prefix[i] = sum of arr[:i]

    for (int i = 0; i < (int)arr.size(); i++) {
        prefix[i + 1] = prefix[i] + arr[i];
    }

    // sum of arr[left..right], inclusive: prefix[right + 1] - prefix[left]
    return prefix;
}
`,Rt=`from collections import deque


class RollingQueue:
    def __init__(self, window):
        self.window = window
        self.que = deque()

    def push(self, timestamp):
        self.que.append(timestamp)

        while self.que and self.que[0] < timestamp - self.window:
            self.que.popleft()

        return len(self.que)
`,Bt=`class RollingQueue {
    constructor(window) {
        this.window = window
        this.que = []
        this.head = 0
    }

    push(timestamp) {
        this.que.push(timestamp)

        while (this.head < this.que.length && this.que[this.head] < timestamp - this.window) {
            this.head++
        }

        return this.que.length - this.head
    }
}
`,Ft=`import java.util.ArrayDeque;
import java.util.Deque;


class RollingQueue {
    private final int window;
    private final Deque<Integer> que;

    public RollingQueue(int window) {
        this.window = window;
        this.que = new ArrayDeque<>();
    }

    public int push(int timestamp) {
        que.offerLast(timestamp);

        while (!que.isEmpty() && que.peekFirst() < timestamp - window) {
            que.pollFirst();
        }

        return que.size();
    }
}
`,Gt=`#include <queue>

using namespace std;


class RollingQueue {
private:
    int window;
    queue<int> que;

public:
    RollingQueue(int window) : window(window) {}

    int push(int timestamp) {
        que.push(timestamp);

        while (!que.empty() && que.front() < timestamp - window) {
            que.pop();
        }

        return que.size();
    }
};
`,Yt=`from collections import deque


def fn(arr, k):
    window = deque()  # indices; their values decrease front to back, so the front is the max
    ans = []

    for i, num in enumerate(arr):
        while window and arr[window[-1]] <= num:  # >= for the window min
            window.pop()  # can't be the max while num is in the window
        window.append(i)

        if window[0] <= i - k:
            window.popleft()  # front index slid out of the window

        if i >= k - 1:  # the first full window ends at index k - 1
            ans.append(arr[window[0]])

    return ans
`,Ht=`const fn = (arr, k) => {
    const window = [] // indices; their values decrease front to back, so the front is the max
    let head = 0 // window[head..] is the live deque
    const ans = []

    for (let i = 0; i < arr.length; i++) {
        while (window.length > head && arr[window[window.length - 1]] <= arr[i]) { // >= for the window min
            window.pop() // can't be the max while arr[i] is in the window
        }
        window.push(i)

        if (window[head] <= i - k) {
            head++ // front index slid out of the window
        }

        if (i >= k - 1) { // the first full window ends at index k - 1
            ans.push(arr[window[head]])
        }
    }

    return ans
}
`,Vt=`import java.util.ArrayDeque;
import java.util.Deque;


public int[] fn(int[] arr, int k) {
    Deque<Integer> window = new ArrayDeque<>();  // indices; their values decrease front to back, so the front is the max
    int[] ans = new int[arr.length - k + 1];

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!window.isEmpty() && arr[window.peekLast()] <= num) {  // >= for the window min
            window.pollLast();  // can't be the max while num is in the window
        }
        window.offerLast(i);

        if (window.peekFirst() <= i - k) {
            window.pollFirst();  // front index slid out of the window
        }

        if (i >= k - 1) {  // the first full window ends at index k - 1
            ans[i - k + 1] = arr[window.peekFirst()];
        }
    }

    return ans;
}
`,Wt=`#include <deque>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr, int k) {
    deque<int> window;  // indices; their values decrease front to back, so the front is the max
    vector<int> ans;

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!window.empty() && arr[window.back()] <= arr[i]) {  // >= for the window min
            window.pop_back();  // can't be the max while arr[i] is in the window
        }
        window.push_back(i);

        if (window.front() <= i - k) {
            window.pop_front();  // front index slid out of the window
        }

        if (i >= k - 1) {  // the first full window ends at index k - 1
            ans.push_back(arr[window.front()]);
        }
    }

    return ans;
}
`,Kt=`def fn(arr):
    window = 0  # summary of arr[left..right]: a sum, a count, ...
    left = 0
    ans = 0

    for right in range(len(arr)):
        window += arr[right]

        while WINDOW_INVALID:  # e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left]
            left += 1

        ans = max(ans, right - left + 1)  # TODO: or whatever ans tracks

    return ans
`,Ut=`const fn = (arr) => {
    let window = 0 // summary of arr[left..right]: a sum, a count, ...
    let left = 0
    let ans = 0

    for (let right = 0; right < arr.length; right++) {
        window += arr[right]

        while (WINDOW_INVALID) { // e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left]
            left++
        }

        ans = Math.max(ans, right - left + 1) // TODO: or whatever ans tracks
    }

    return ans
}
`,Qt=`public int fn(int[] arr) {
    int window = 0;  // summary of arr[left..right]: a sum, a count, ...
    int left = 0;
    int ans = 0;

    for (int right = 0; right < arr.length; right++) {
        window += arr[right];

        while (WINDOW_INVALID) {  // e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left];
            left++;
        }

        ans = Math.max(ans, right - left + 1);  // TODO: or whatever ans tracks
    }

    return ans;
}
`,Xt=`#include <algorithm>
#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int window = 0;  // summary of arr[left..right]: a sum, a count, ...
    int left = 0;
    int ans = 0;

    for (int right = 0; right < (int)arr.size(); right++) {
        window += arr[right];

        while (WINDOW_INVALID) {  // e.g. window > k; fixed size k: right - left + 1 > k
            window -= arr[left];
            left++;
        }

        ans = max(ans, right - left + 1);  // TODO: or whatever ans tracks
    }

    return ans;
}
`,$t=`from collections import defaultdict


def fn(arr, k):
    def count_at_most(limit):  # subarrays whose window stays within limit
        if limit < 0:
            return 0

        counts = defaultdict(int)
        left = 0
        total = 0

        for right, num in enumerate(arr):
            counts[num] += 1

            while OVER_LIMIT:  # e.g. len(counts) > limit
                counts[arr[left]] -= 1
                if counts[arr[left]] == 0:
                    del counts[arr[left]]
                left += 1

            total += right - left + 1  # every valid window that ends at right

        return total

    return count_at_most(k) - count_at_most(k - 1)  # exactly k = at most k minus at most k - 1
`,Zt=`const fn = (arr, k) => {
    const countAtMost = (limit) => { // subarrays whose window stays within limit
        if (limit < 0) return 0

        const counts = new Map()
        let left = 0
        let total = 0

        for (let right = 0; right < arr.length; right++) {
            counts.set(arr[right], (counts.get(arr[right]) || 0) + 1)

            while (OVER_LIMIT) { // e.g. counts.size > limit
                counts.set(arr[left], counts.get(arr[left]) - 1)
                if (counts.get(arr[left]) === 0) {
                    counts.delete(arr[left])
                }
                left++
            }

            total += right - left + 1 // every valid window that ends at right
        }

        return total
    }

    return countAtMost(k) - countAtMost(k - 1) // exactly k = at most k minus at most k - 1
}
`,nr=`import java.util.HashMap;
import java.util.Map;


public int fn(int[] arr, int k) {
    return countAtMost(arr, k) - countAtMost(arr, k - 1);  // exactly k = at most k minus at most k - 1
}

// subarrays whose window stays within limit
private int countAtMost(int[] arr, int limit) {
    if (limit < 0) return 0;

    Map<Integer, Integer> counts = new HashMap<>();
    int left = 0;
    int total = 0;

    for (int right = 0; right < arr.length; right++) {
        counts.merge(arr[right], 1, Integer::sum);

        while (OVER_LIMIT) {  // e.g. counts.size() > limit
            counts.merge(arr[left], -1, Integer::sum);
            if (counts.get(arr[left]) == 0) {
                counts.remove(arr[left]);
            }
            left++;
        }

        total += right - left + 1;  // every valid window that ends at right
    }

    return total;
}
`,er=`#include <unordered_map>
#include <vector>

using namespace std;


int count_at_most(vector<int>& arr, int limit) {  // subarrays whose window stays within limit
    if (limit < 0) return 0;

    unordered_map<int, int> counts;
    int left = 0;
    int total = 0;

    for (int right = 0; right < (int)arr.size(); right++) {
        counts[arr[right]]++;

        while (OVER_LIMIT) {  // e.g. (int)counts.size() > limit
            counts[arr[left]]--;
            if (counts[arr[left]] == 0) {
                counts.erase(arr[left]);
            }
            left++;
        }

        total += right - left + 1;  // every valid window that ends at right
    }

    return total;
}

int fn(vector<int>& arr, int k) {
    return count_at_most(arr, k) - count_at_most(arr, k - 1);  // exactly k = at most k minus at most k - 1
}
`,tr=`def bucket_sort(arr: list) -> list:
    num_buckets = 10
    min_num = min(arr)
    max_num = max(arr)
    bucket_size = (max_num - min_num) / num_buckets
    buckets = [[] for _ in range(num_buckets)]

    for num in arr:
        index = min(int((num - min_num) / bucket_size), num_buckets - 1)
        buckets[index].append(num)

    return [num for bucket in buckets for num in sorted(bucket)]
`,rr=`const bucketSort = (arr) => {
    const num_buckets = 10
    const min_num = Math.min(...arr)
    const max_num = Math.max(...arr)
    const bucket_size = (max_num - min_num) / num_buckets
    const buckets = Array.from({ length: num_buckets }, () => [])

    for (const num of arr) {
        const index = Math.min(Math.floor((num - min_num) / bucket_size), num_buckets - 1)
        buckets[index].push(num)
    }

    return buckets.flatMap(bucket => bucket.sort((a, b) => a - b))
}
`,ir=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.Collections;
import java.util.List;


public static int[] bucketSort(int[] arr) {
    int numBuckets = 10;
    int index;
    int[] result = new int[arr.length];
    int minNum = Arrays.stream(arr).min().getAsInt();
    int maxNum = Arrays.stream(arr).max().getAsInt();
    double bucketSize = (double) (maxNum - minNum) / numBuckets;
    List<List<Integer>> buckets = new ArrayList<>(numBuckets);

    for (int i = 0; i < numBuckets; i++) {
        buckets.add(new ArrayList<>());
    }

    for (int num : arr) {
        index = Math.min((int) ((num - minNum) / bucketSize), numBuckets - 1);
        buckets.get(index).add(num);
    }

    index = 0;

    for (List<Integer> bucket : buckets) {
        Collections.sort(bucket);

        for (int num : bucket) {
            result[index++] = num;
        }
    }

    return result;
}
`,sr=`#include <vector>
#include <algorithm>

using namespace std;


vector<int> BucketSort(vector<int>& arr) {
    int num_buckets = 10;
    int min_num = *min_element(arr.begin(), arr.end());
    int max_num = *max_element(arr.begin(), arr.end());
    double bucket_size = static_cast<double>(max_num - min_num) / num_buckets;
    vector<vector<int>> buckets(num_buckets);
    vector<int> result;

    for (int num : arr) {
        int index = min(static_cast<int>((num - min_num) / bucket_size), num_buckets - 1);
        buckets[index].push_back(num);
    }

    for (auto& bucket : buckets) {
        sort(bucket.begin(), bucket.end());
        result.insert(result.end(), bucket.begin(), bucket.end());
    }

    return result;
}
`,or=`def counting_sort(arr: list) -> list:
    max_num = max(arr)
    min_num = min(arr)
    count_range = max_num - min_num + 1
    count = [0] * count_range
    output = [0] * len(arr)

    for num in arr:
        count[num - min_num] += 1

    for i in range(1, count_range):
        count[i] += count[i - 1]

    for num in arr[::-1]:
        output[count[num - min_num] - 1] = num
        count[num - min_num] -= 1

    return output
`,ar=`const countingSort = (arr) => {
    const max_num = Math.max(...arr)
    const min_num = Math.min(...arr)
    const count_range = max_num - min_num + 1
    const count = Array(count_range).fill(0)
    const output = Array(arr.length)

    for (const num of arr) {
        count[num - min_num]++
    }

    for (let i = 1; i < count_range; i++) {
        count[i] += count[i - 1]
    }

    for (let i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - min_num] - 1] = arr[i]
        count[arr[i] - min_num]--
    }

    return output
}
`,lr=`import java.util.Arrays;


public static int[] countingSort(int[] arr) {
    int maxNum = Arrays.stream(arr).max().orElse(Integer.MIN_VALUE);
    int minNum = Arrays.stream(arr).min().orElse(Integer.MAX_VALUE);
    int countRange = maxNum - minNum + 1;
    int[] count = new int[countRange];
    int[] output = new int[arr.length];

    for (int num : arr) {
        count[num - minNum]++;
    }

    for (int i = 1; i < countRange; i++) {
        count[i] += count[i - 1];
    }

    for (int i = arr.length - 1; i >= 0; i--) {
        output[count[arr[i] - minNum] - 1] = arr[i];
        count[arr[i] - minNum]--;
    }

    return output;
}
`,cr=`#include <vector>
#include <algorithm>

using namespace std;


vector<int> CountingSort(vector<int>& arr) {
    int max_num = *max_element(arr.begin(), arr.end());
    int min_num = *min_element(arr.begin(), arr.end());
    int count_range = max_num - min_num + 1;
    vector<int> count(count_range, 0);
    vector<int> output(arr.size(), 0);

    for (int num : arr) {
        count[num - min_num]++;
    }

    for (int i = 1; i < count_range; ++i) {
        count[i] += count[i - 1];
    }

    for (int i = arr.size() - 1; i >= 0; --i) {
        output[count[arr[i] - min_num] - 1] = arr[i];
        count[arr[i] - min_num]--;
    }

    return output;
}
`,dr=`def fn(intervals):
    intervals.sort(key=lambda x: x[0])
    merged = []

    for start, end in intervals:
        if merged and start <= merged[-1][1]:
            merged[-1][1] = max(merged[-1][1], end)
        else:
            merged.append([start, end])

    return merged
`,ur=`const fn = (intervals) => {
    intervals.sort((a, b) => a[0] - b[0])
    const merged = []

    for (const [start, end] of intervals) {
        if (merged.length && start <= merged[merged.length - 1][1]) {
            merged[merged.length - 1][1] = Math.max(merged[merged.length - 1][1], end)
        } else {
            merged.push([start, end])
        }
    }

    return merged
}
`,hr=`import java.util.ArrayList;
import java.util.Arrays;
import java.util.List;


public int[][] fn(int[][] intervals) {
    Arrays.sort(intervals, (a, b) -> Integer.compare(a[0], b[0]));
    List<int[]> merged = new ArrayList<>();

    for (int[] interval : intervals) {
        if (!merged.isEmpty() && interval[0] <= merged.get(merged.size() - 1)[1]) {
            int[] last = merged.get(merged.size() - 1);
            last[1] = Math.max(last[1], interval[1]);
        } else {
            merged.add(new int[]{interval[0], interval[1]});
        }
    }

    return merged.toArray(new int[merged.size()][]);
}
`,fr=`#include <algorithm>
#include <vector>

using namespace std;


vector<vector<int>> fn(vector<vector<int>>& intervals) {
    sort(intervals.begin(), intervals.end());
    vector<vector<int>> merged;

    for (const auto& interval : intervals) {
        if (!merged.empty() && interval[0] <= merged.back()[1]) {
            merged.back()[1] = max(merged.back()[1], interval[1]);
        } else {
            merged.push_back(interval);
        }
    }

    return merged;
}
`,pr=`def merge_sort(arr: list) -> list:
    n = len(arr)

    if n <= 1:
        return arr

    mid = n // 2
    left = merge_sort(arr[:mid])
    right = merge_sort(arr[mid:])

    return merge(left, right)

def merge(left: list, right: list) -> list:
    output = []
    i = j = 0

    while i < len(left) and j < len(right):
        if left[i] <= right[j]:
            output.append(left[i])
            i += 1
        else:
            output.append(right[j])
            j += 1

    output.extend(left[i:])
    output.extend(right[j:])

    return output
`,gr=`const mergeSort = (arr) => {
    const n = arr.length

    if (n <= 1) {
        return arr
    }

    const mid = Math.floor(n / 2)
    const left = mergeSort(arr.slice(0, mid))
    const right = mergeSort(arr.slice(mid))

    return merge(left, right)
}

const merge = (left, right) => {
    const output = []
    let i = 0
    let j = 0

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            output.push(left[i])
            i += 1
        } else {
            output.push(right[j])
            j += 1
        }
    }

    output.push(...left.slice(i))
    output.push(...right.slice(j))

    return output
}
`,mr=`import java.util.Arrays;


public static int[] mergeSort(int[] arr) {
    int n = arr.length;

    if (n <= 1) {
        return arr;
    }

    int mid = n / 2;
    int[] left = Arrays.copyOfRange(arr, 0, mid);
    int[] right = Arrays.copyOfRange(arr, mid, n);

    left = mergeSort(left);
    right = mergeSort(right);

    return merge(left, right);
}

public static int[] merge(int[] left, int[] right) {
    int[] output = new int[left.length + right.length];
    int i = 0, j = 0, k = 0;

    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) {
            output[k++] = left[i++];
        } else {
            output[k++] = right[j++];
        }
    }

    while (i < left.length) {
        output[k++] = left[i++];
    }

    while (j < right.length) {
        output[k++] = right[j++];
    }

    return output;
}
`,wr=`#include <vector>

using namespace std;


vector<int> Merge(vector<int>& left, vector<int>& right) {
    vector<int> output;
    size_t i = 0;
    size_t j = 0;

    while (i < left.size() && j < right.size()) {
        if (left[i] <= right[j]) {
            output.push_back(left[i]);
            i++;
        } else {
            output.push_back(right[j]);
            j++;
        }
    }

    output.insert(output.end(), left.begin() + i, left.end());
    output.insert(output.end(), right.begin() + j, right.end());

    return output;
}

vector<int> MergeSort(vector<int>& arr) {
    int n = arr.size();

    if (n <= 1) {
        return arr;
    }

    int mid = n / 2;
    vector<int> left(arr.begin(), arr.begin() + mid);
    vector<int> right(arr.begin() + mid, arr.end());

    left = MergeSort(left);
    right = MergeSort(right);

    return Merge(left, right);
}
`,br=`def quick_sort(arr: list) -> list:
    n = len(arr)

    if n <= 1:
        return arr

    pivot = arr[n // 2]
    left = [x for x in arr if x < pivot]
    right = [x for x in arr if x > pivot]

    return quick_sort(left) + [pivot] + quick_sort(right)
`,vr=`const quickSort = (arr) => {
    const n = arr.length

    if (n <= 1) {
        return arr
    }

    const pivot = arr[Math.floor(n / 2)]
    const left = arr.filter(x => x < pivot)
    const right = arr.filter(x => x > pivot)

    return [...quickSort(left), pivot, ...quickSort(right)]
}
`,kr=`import java.util.ArrayList;
import java.util.List;


public static int[] quickSort(int[] arr) {
    int n = arr.length;

    if (n <= 1) {
        return arr;
    }

    int pivot = arr[n / 2];
    List<Integer> left = new ArrayList<>();
    List<Integer> right = new ArrayList<>();

    for (int x : arr) {
        if (x < pivot) {
            left.add(x);
        } else if (x > pivot) {
            right.add(x);
        }
    }

    int[] sortedLeft = quickSort(left.stream().mapToInt(i -> i).toArray());
    int[] sortedRight = quickSort(right.stream().mapToInt(i -> i).toArray());
    int[] result = new int[n];

    System.arraycopy(sortedLeft, 0, result, 0, sortedLeft.length);
    result[sortedLeft.length] = pivot;
    System.arraycopy(sortedRight, 0, result, sortedLeft.length + 1, sortedRight.length);

    return result;
}
`,xr=`#include <vector>

using namespace std;


vector<int> QuickSort(vector<int>& arr) {
    int n = arr.size();

    if (n <= 1) {
        return arr;
    }

    int pivot = arr[n / 2];
    vector<int> left, right;

    for (int x : arr) {
        if (x < pivot) {
            left.push_back(x);
        } else if (x > pivot) {
            right.push_back(x);
        }
    }

    left = QuickSort(left);
    right = QuickSort(right);

    left.push_back(pivot);
    left.insert(left.end(), right.begin(), right.end());

    return left;
}
`,yr=`def fn(s):
    matching = {')': '(', ']': '[', '}': '{'}
    stack = []

    for ch in s:
        if ch in matching:
            if not stack or stack[-1] != matching[ch]:
                return False
            stack.pop()
        else:
            stack.append(ch)

    return not stack
`,_r=`const fn = (s) => {
    const matching = { ')': '(', ']': '[', '}': '{' }
    const stack = []

    for (const ch of s) {
        if (ch in matching) {
            if (!stack.length || stack[stack.length - 1] !== matching[ch]) {
                return false
            }
            stack.pop()
        } else {
            stack.push(ch)
        }
    }

    return stack.length === 0
}
`,Lr=`import java.util.ArrayDeque;
import java.util.Deque;
import java.util.Map;


public boolean fn(String s) {
    Map<Character, Character> matching = Map.of(')', '(', ']', '[', '}', '{');
    Deque<Character> stack = new ArrayDeque<>();

    for (char ch : s.toCharArray()) {
        if (matching.containsKey(ch)) {
            if (stack.isEmpty() || !stack.peek().equals(matching.get(ch))) {
                return false;
            }
            stack.pop();
        } else {
            stack.push(ch);
        }
    }

    return stack.isEmpty();
}
`,Sr=`#include <stack>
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
`,Ar=`def fn(arr):
    stack = []  # indices; their values decrease from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next greater value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] < num:
            ans[stack.pop()] = num  # TODO: num is the first greater value after the popped index
        stack.append(i)

    return ans
`,Tr=`const fn = (arr) => {
    const stack = [] // indices; their values decrease from bottom to top
    const ans = new Array(arr.length).fill(-1) // ans[i] = next greater value after arr[i], or -1

    for (let i = 0; i < arr.length; i++) {
        const num = arr[i]
        while (stack.length && arr[stack[stack.length - 1]] < num) {
            ans[stack.pop()] = num // TODO: num is the first greater value after the popped index
        }
        stack.push(i)
    }

    return ans
}
`,Nr=`import java.util.Arrays;
import java.util.Stack;


public int[] fn(int[] arr) {
    Stack<Integer> stack = new Stack<>();  // indices; their values decrease from bottom to top
    int[] ans = new int[arr.length];  // ans[i] = next greater value after arr[i], or -1
    Arrays.fill(ans, -1);

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!stack.isEmpty() && arr[stack.peek()] < num) {
            ans[stack.pop()] = num;  // TODO: num is the first greater value after the popped index
        }
        stack.push(i);
    }

    return ans;
}
`,Pr=`#include <stack>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    stack<int> stk;  // indices; their values decrease from bottom to top
    vector<int> ans(arr.size(), -1);  // ans[i] = next greater value after arr[i], or -1

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!stk.empty() && arr[stk.top()] < arr[i]) {
            ans[stk.top()] = arr[i];  // TODO: arr[i] is the first greater value after the popped index
            stk.pop();
        }
        stk.push(i);
    }

    return ans;
}
`,jr=`def fn(arr):
    stack = []  # indices; their values increase from bottom to top
    ans = [-1] * len(arr)  # ans[i] = next smaller value after arr[i], or -1

    for i, num in enumerate(arr):
        while stack and arr[stack[-1]] > num:
            ans[stack.pop()] = num  # TODO: num is the first smaller value after the popped index
        stack.append(i)

    return ans
`,Mr=`const fn = (arr) => {
    const stack = [] // indices; their values increase from bottom to top
    const ans = new Array(arr.length).fill(-1) // ans[i] = next smaller value after arr[i], or -1

    for (let i = 0; i < arr.length; i++) {
        const num = arr[i]
        while (stack.length && arr[stack[stack.length - 1]] > num) {
            ans[stack.pop()] = num // TODO: num is the first smaller value after the popped index
        }
        stack.push(i)
    }

    return ans
}
`,Ir=`import java.util.Arrays;
import java.util.Stack;


public int[] fn(int[] arr) {
    Stack<Integer> stack = new Stack<>();  // indices; their values increase from bottom to top
    int[] ans = new int[arr.length];  // ans[i] = next smaller value after arr[i], or -1
    Arrays.fill(ans, -1);

    for (int i = 0; i < arr.length; i++) {
        int num = arr[i];
        while (!stack.isEmpty() && arr[stack.peek()] > num) {
            ans[stack.pop()] = num;  // TODO: num is the first smaller value after the popped index
        }
        stack.push(i);
    }

    return ans;
}
`,Er=`#include <stack>
#include <vector>

using namespace std;


vector<int> fn(vector<int>& arr) {
    stack<int> stk;  // indices; their values increase from bottom to top
    vector<int> ans(arr.size(), -1);  // ans[i] = next smaller value after arr[i], or -1

    for (int i = 0; i < (int)arr.size(); i++) {
        while (!stk.empty() && arr[stk.top()] > arr[i]) {
            ans[stk.top()] = arr[i];  // TODO: arr[i] is the first smaller value after the popped index
            stk.pop();
        }
        stk.push(i);
    }

    return ans;
}
`,Or=`def fn(s: str):
    parts = []

    for char in s:
        parts.append(char)  # TODO: append whatever piece belongs in the output

    return ''.join(parts)  # one O(n) join; += in a loop can be O(n^2)
`,qr=`const fn = (s) => {
    const parts = []

    for (const char of s) {
        parts.push(char) // TODO: append whatever piece belongs in the output
    }

    return parts.join('') // one O(n) join; += in a loop can be O(n^2)
}
`,zr=`public String fn(String s) {
    StringBuilder parts = new StringBuilder();

    for (char c : s.toCharArray()) {
        parts.append(c);  // TODO: append whatever piece belongs in the output
    }

    return parts.toString();  // one O(n) build; += on a String in a loop can be O(n^2)
}
`,Dr=`#include <string>

using namespace std;


string fn(string s) {
    string parts;  // std::string is mutable, so no join needed

    for (char ch : s) {
        parts.push_back(ch);  // TODO: append whatever piece belongs in the output
    }

    return parts;
}
`,Cr=`from collections import deque


def fn(root):
    if not root:
        return []

    queue = deque([root])
    ans = []

    while queue:
        level = []

        for _ in range(len(queue)):  # the queue holds exactly one level right now
            node = queue.popleft()
            level.append(node.val)
            if node.left:
                queue.append(node.left)
            if node.right:
                queue.append(node.right)

        ans.append(level)  # TODO: or whatever each level contributes

    return ans
`,Jr=`const fn = (root) => {
    if (!root) {
        return []
    }

    const queue = [root]
    let head = 0 // queue[head..] is what's still waiting
    const ans = []

    while (head < queue.length) {
        const level = []
        const levelEnd = queue.length // the queue holds exactly one level right now

        while (head < levelEnd) {
            const node = queue[head++]
            level.push(node.val)
            if (node.left) {
                queue.push(node.left)
            }
            if (node.right) {
                queue.push(node.right)
            }
        }

        ans.push(level) // TODO: or whatever each level contributes
    }

    return ans
}
`,Rr=`import java.util.ArrayList;
import java.util.LinkedList;
import java.util.List;
import java.util.Queue;


public List<List<Integer>> fn(TreeNode root) {
    if (root == null) {
        return new ArrayList<>();
    }

    Queue<TreeNode> queue = new LinkedList<>();
    queue.add(root);
    List<List<Integer>> ans = new ArrayList<>();

    while (!queue.isEmpty()) {
        List<Integer> level = new ArrayList<>();
        int levelSize = queue.size();  // the queue holds exactly one level right now

        for (int i = 0; i < levelSize; i++) {
            TreeNode node = queue.remove();
            level.add(node.val);
            if (node.left != null) {
                queue.add(node.left);
            }
            if (node.right != null) {
                queue.add(node.right);
            }
        }

        ans.add(level);  // TODO: or whatever each level contributes
    }

    return ans;
}
`,Br=`#include <queue>
#include <vector>

using namespace std;


vector<vector<int>> fn(TreeNode* root) {
    if (root == nullptr) {
        return {};
    }

    queue<TreeNode*> que;
    que.push(root);
    vector<vector<int>> ans;

    while (!que.empty()) {
        vector<int> level;
        int level_size = que.size();  // the queue holds exactly one level right now

        for (int i = 0; i < level_size; i++) {
            TreeNode* node = que.front();
            que.pop();
            level.push_back(node->val);
            if (node->left != nullptr) {
                que.push(node->left);
            }
            if (node->right != nullptr) {
                que.push(node->right);
            }
        }

        ans.push_back(level);  // TODO: or whatever each level contributes
    }

    return ans;
}
`,Fr=`def fn(root, target):
    curr = root

    while curr:
        if target < curr.val:
            curr = curr.left
        elif target > curr.val:
            curr = curr.right
        else:
            return curr

    return None
`,Gr=`const fn = (root, target) => {
    let curr = root

    while (curr) {
        if (target < curr.val) {
            curr = curr.left
        } else if (target > curr.val) {
            curr = curr.right
        } else {
            return curr
        }
    }

    return null
}
`,Yr=`public TreeNode fn(TreeNode root, int target) {
    TreeNode curr = root;

    while (curr != null) {
        if (target < curr.val) {
            curr = curr.left;
        } else if (target > curr.val) {
            curr = curr.right;
        } else {
            return curr;
        }
    }

    return null;
}
`,Hr=`TreeNode* fn(TreeNode* root, int target) {
    TreeNode* curr = root;

    while (curr) {
        if (target < curr->val) {
            curr = curr->left;
        } else if (target > curr->val) {
            curr = curr->right;
        } else {
            return curr;
        }
    }

    return nullptr;
}
`,Vr=`def fn(root):
    best = 0  # the best path can bend through any node, so it lives outside the recursion

    def dfs(node):  # returns the best single branch going down from node
        nonlocal best
        if not node:
            return 0

        left = dfs(node.left)
        right = dfs(node.right)
        best = max(best, left + right)  # the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

        return 1 + max(left, right)  # only one branch can continue up to the parent

    dfs(root)
    return best
`,Wr=`const fn = (root) => {
    let best = 0 // the best path can bend through any node, so it lives outside the recursion

    const dfs = (node) => { // returns the best single branch going down from node
        if (!node) {
            return 0
        }

        const left = dfs(node.left)
        const right = dfs(node.right)
        best = Math.max(best, left + right) // the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

        return 1 + Math.max(left, right) // only one branch can continue up to the parent
    }

    dfs(root)
    return best
}
`,Kr=`private int best;  // the best path can bend through any node, so it lives outside the recursion

public int fn(TreeNode root) {
    best = 0;
    dfs(root);
    return best;
}

private int dfs(TreeNode node) {  // returns the best single branch going down from node
    if (node == null) {
        return 0;
    }

    int left = dfs(node.left);
    int right = dfs(node.right);
    best = Math.max(best, left + right);  // the path that bends here; max path sum: node.val + max(left, 0) + max(right, 0)

    return 1 + Math.max(left, right);  // only one branch can continue up to the parent
}
`,Ur=`#include <algorithm>

using namespace std;


// returns the best single branch going down from node
int dfs(TreeNode* node, int& best) {
    if (node == nullptr) {
        return 0;
    }

    int left = dfs(node->left, best);
    int right = dfs(node->right, best);
    best = max(best, left + right);  // the path that bends here; max path sum: node->val + max(left, 0) + max(right, 0)

    return 1 + max(left, right);  // only one branch can continue up to the parent
}

int fn(TreeNode* root) {
    int best = 0;  // the best path can bend through any node, so it lives outside the recursion
    dfs(root, best);
    return best;
}
`,Qr=`def fn(root):  # in-order: left subtree, node, right subtree
    stack = []
    node = root
    ans = []

    while stack or node:
        while node:  # go as far left as possible
            stack.append(node)
            node = node.left

        node = stack.pop()
        ans.append(node.val)  # TODO: visit node; a BST yields values in sorted order
        node = node.right

    return ans
`,Xr=`const fn = (root) => { // in-order: left subtree, node, right subtree
    const stack = []
    let node = root
    const ans = []

    while (stack.length || node) {
        while (node) { // go as far left as possible
            stack.push(node)
            node = node.left
        }

        node = stack.pop()
        ans.push(node.val) // TODO: visit node; a BST yields values in sorted order
        node = node.right
    }

    return ans
}
`,$r=`import java.util.ArrayList;
import java.util.List;
import java.util.Stack;


public List<Integer> fn(TreeNode root) {  // in-order: left subtree, node, right subtree
    Stack<TreeNode> stack = new Stack<>();
    TreeNode node = root;
    List<Integer> ans = new ArrayList<>();

    while (!stack.isEmpty() || node != null) {
        while (node != null) {  // go as far left as possible
            stack.push(node);
            node = node.left;
        }

        node = stack.pop();
        ans.add(node.val);  // TODO: visit node; a BST yields values in sorted order
        node = node.right;
    }

    return ans;
}
`,Zr=`#include <stack>
#include <vector>

using namespace std;


vector<int> fn(TreeNode* root) {  // in-order: left subtree, node, right subtree
    stack<TreeNode*> stk;
    TreeNode* node = root;
    vector<int> ans;

    while (!stk.empty() || node != nullptr) {
        while (node != nullptr) {  // go as far left as possible
            stk.push(node);
            node = node->left;
        }

        node = stk.top();
        stk.pop();
        ans.push_back(node->val);  // TODO: visit node; a BST yields values in sorted order
        node = node->right;
    }

    return ans;
}
`,ni=`def fn(root):
    def dfs(node):  # add parameters for values passed down, e.g. dfs(node, max_so_far)
        if not node:
            return EMPTY  # answer for an empty subtree

        left = dfs(node.left)
        right = dfs(node.right)

        return COMBINE  # this subtree's answer from node.val, left and right

    return dfs(root)
`,ei=`const fn = (root) => {
    const dfs = (node) => { // add parameters for values passed down, e.g. dfs(node, maxSoFar)
        if (!node) {
            return EMPTY // answer for an empty subtree
        }

        const left = dfs(node.left)
        const right = dfs(node.right)

        return COMBINE // this subtree's answer from node.val, left and right
    }

    return dfs(root)
}
`,ti=`public int fn(TreeNode root) {
    return dfs(root);
}

// add parameters for values passed down, e.g. dfs(node, maxSoFar)
private int dfs(TreeNode node) {
    if (node == null) {
        return EMPTY;  // answer for an empty subtree
    }

    int left = dfs(node.left);
    int right = dfs(node.right);

    return COMBINE;  // this subtree's answer from node.val, left and right
}
`,ri=`using namespace std;


int dfs(TreeNode* node) {  // add parameters for values passed down, e.g. dfs(node, max_so_far)
    if (node == nullptr) {
        return EMPTY;  // answer for an empty subtree
    }

    int left = dfs(node->left);
    int right = dfs(node->right);

    return COMBINE;  // this subtree's answer from node->val, left and right
}

int fn(TreeNode* root) {
    return dfs(root);
}
`,ii=`def fn(arr):
    write = 0  # arr[:write] holds the elements kept so far

    for read in range(len(arr)):
        if KEEP:  # e.g. arr[read] != 0
            arr[write] = arr[read]
            write += 1

    return write  # new length
`,si=`const fn = (arr) => {
    let write = 0 // arr[0..write-1] holds the elements kept so far

    for (let read = 0; read < arr.length; read++) {
        if (KEEP) { // e.g. arr[read] !== 0
            arr[write] = arr[read]
            write++
        }
    }

    return write // new length
}
`,oi=`public int fn(int[] arr) {
    int write = 0;  // arr[0..write-1] holds the elements kept so far

    for (int read = 0; read < arr.length; read++) {
        if (KEEP) {  // e.g. arr[read] != 0
            arr[write] = arr[read];
            write++;
        }
    }

    return write;  // new length
}
`,ai=`#include <vector>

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
`,li=`def fn(arr):
    left = 0
    right = len(arr) - 1
    ans = 0

    while left < right:
        # TODO: use arr[left] and arr[right] to update ans
        if MOVE_LEFT:  # e.g. arr[left] + arr[right] < target
            left += 1
        else:
            right -= 1

    return ans
`,ci=`const fn = (arr) => {
    let left = 0
    let right = arr.length - 1
    let ans = 0

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) { // e.g. arr[left] + arr[right] < target
            left++
        } else {
            right--
        }
    }

    return ans
}
`,di=`public int fn(int[] arr) {
    int left = 0;
    int right = arr.length - 1;
    int ans = 0;

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) {  // e.g. arr[left] + arr[right] < target
            left++;
        } else {
            right--;
        }
    }

    return ans;
}
`,ui=`#include <vector>

using namespace std;


int fn(vector<int>& arr) {
    int left = 0;
    int right = (int)arr.size() - 1;
    int ans = 0;

    while (left < right) {
        // TODO: use arr[left] and arr[right] to update ans
        if (MOVE_LEFT) {  // e.g. arr[left] + arr[right] < target
            left++;
        } else {
            right--;
        }
    }

    return ans;
}
`,hi=`def fn(arr1, arr2):
    i = 0
    j = 0
    ans = 0

    while i < len(arr1) and j < len(arr2):
        # TODO: use arr1[i] and arr2[j] to update ans
        if TAKE_FROM_ARR1:  # e.g. arr1[i] <= arr2[j]
            i += 1
        else:
            j += 1

    while i < len(arr1):  # leftovers once arr2 runs out
        # TODO: use arr1[i]
        i += 1

    while j < len(arr2):  # leftovers once arr1 runs out
        # TODO: use arr2[j]
        j += 1

    return ans
`,fi=`let fn = (arr1, arr2) => {
    let i = 0
    let j = 0
    let ans = 0

    while (i < arr1.length && j < arr2.length) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) { // e.g. arr1[i] <= arr2[j]
            i++
        } else {
            j++
        }
    }

    while (i < arr1.length) { // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++
    }

    while (j < arr2.length) { // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++
    }

    return ans
}
`,pi=`public int fn(int[] arr1, int[] arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < arr1.length && j < arr2.length) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) {  // e.g. arr1[i] <= arr2[j]
            i++;
        } else {
            j++;
        }
    }

    while (i < arr1.length) {  // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++;
    }

    while (j < arr2.length) {  // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++;
    }

    return ans;
}
`,gi=`#include <vector>

using namespace std;


int fn(vector<int>& arr1, vector<int>& arr2) {
    int i = 0;
    int j = 0;
    int ans = 0;

    while (i < (int)arr1.size() && j < (int)arr2.size()) {
        // TODO: use arr1[i] and arr2[j] to update ans
        if (TAKE_FROM_ARR1) {  // e.g. arr1[i] <= arr2[j]
            i++;
        } else {
            j++;
        }
    }

    while (i < (int)arr1.size()) {  // leftovers once arr2 runs out
        // TODO: use arr1[i]
        i++;
    }

    while (j < (int)arr2.size()) {  // leftovers once arr1 runs out
        // TODO: use arr2[j]
        j++;
    }

    return ans;
}
`,mi=`def fn(nums):
    ans = 0  # missing number in 0..n: start at len(nums) and XOR in every index i too

    for num in nums:
        ans ^= num  # x ^ x = 0 and x ^ 0 = x, so every pair cancels

    return ans
`,wi=`const fn = (nums) => {
    let ans = 0 // missing number in 0..n: start at nums.length and XOR in every index i too

    for (const num of nums) {
        ans ^= num // x ^ x = 0 and x ^ 0 = x, so every pair cancels
    }

    return ans
}
`,bi=`public int fn(int[] nums) {
    int ans = 0;  // missing number in 0..n: start at nums.length and XOR in every index i too

    for (int num : nums) {
        ans ^= num;  // x ^ x = 0 and x ^ 0 = x, so every pair cancels
    }

    return ans;
}
`,vi=`#include <vector>

using namespace std;


int fn(vector<int>& nums) {
    int ans = 0;  // missing number in 0..n: start at nums.size() and XOR in every index i too

    for (int num : nums) {
        ans ^= num;  // x ^ x = 0 and x ^ 0 = x, so every pair cancels
    }

    return ans;
}
`,n=(e,t,r,i)=>({python:e,javascript:t,java:r,cpp:i}),ki={backtracking:n(s,o,a,l),"backtracking-dedupe":n(c,d,u,h),"backtracking-permutations":n(f,p,g,m),"backtracking-pruning":n(w,b,v,k),"binary-search":n(x,y,_,L),"binary-search-greedy-maximum":n(S,A,T,N),"binary-search-greedy-minimum":n(P,j,M,I),"binary-search-left-insertion":n(E,O,q,z),"binary-search-right-insertion":n(D,C,J,R),"bit-tricks":n(B,F,G,Y),"bitmask-subsets":n(H,V,W,K),"dp-01-knapsack":n(U,Q,X,$),"dp-bottom-up":n(Z,nn,en,tn),"dp-kadane":n(rn,sn,on,an),"dp-sequence-1d":n(ln,cn,dn,un),"dp-sequence-2d":n(hn,fn,pn,gn),"dp-top-down":n(mn,wn,bn,vn),"dp-unbounded-knapsack":n(kn,xn,yn,_n),"ds-lru-cache":n(Ln,Sn,An,Tn),"ds-trie":n(Nn,Pn,jn,Mn),"ds-union-find":n(In,En,On,qn),"ds-union-find-optimized":n(zn,Dn,Cn,Jn),"graph-bellman-ford":n(Rn,Bn,Fn,Gn),"graph-bfs":n(Yn,Hn,Vn,Wn),"graph-dfs-iterative":n(Kn,Un,Qn,Xn),"graph-dfs-recursive":n($n,Zn,ne,ee),"graph-dijkstra":n(te,re,ie,se),"graph-kahn":n(oe,ae,le,ce),"graph-kruskal":n(de,ue,he,fe),"graph-multi-source-bfs":n(pe,ge,me,we),"graph-prim":n(be,ve,ke,xe),greedy:n(ye,_e,Le,Se),"hashmap-find-number-of-subarrays":n(Ae,Te,Ne,Pe),"hashmap-frequency":n(je,Me,Ie,Ee),"hashmap-sliding-window":n(Oe,qe,ze,De),"heap-find-top-k-elements":n(Ce,Je,Re,Be),"heap-merge-k":n(Fe,Ge,Ye,He),"heap-two-heaps":n(Ve,We,Ke,Ue),"intervals-greedy-end":n(Qe,Xe,$e,Ze),"intervals-sweep":n(nt,et,tt,rt),"linkedlist-fast-and-slow-pointer":n(it,st,ot,at),"linkedlist-merge-sorted":n(lt,ct,dt,ut),"linkedlist-reverse":n(ht,ft,pt,gt),"linkedlist-split-reverse-merge":n(mt,wt,bt,vt),"matrix-diagonals":n(kt,xt,yt,_t),"matrix-rotate-transpose":n(Lt,St,At,Tt),"matrix-spiral":n(Nt,Pt,jt,Mt),"palindrome-expand-center":n(It,Et,Ot,qt),"prefix-sum":n(zt,Dt,Ct,Jt),"queue-design":n(Rt,Bt,Ft,Gt),"queue-monotonic-deque":n(Yt,Ht,Vt,Wt),"sliding-window":n(Kt,Ut,Qt,Xt),"sliding-window-exactly-k":n($t,Zt,nr,er),"sort-bucket":n(tr,rr,ir,sr),"sort-counting":n(or,ar,lr,cr),"sort-first":n(dr,ur,hr,fr),"sort-merge":n(pr,gr,mr,wr),"sort-quick":n(br,vr,kr,xr),"stack-matching":n(yr,_r,Lr,Sr),"stack-monotonic-decreasing":n(Ar,Tr,Nr,Pr),"stack-monotonic-increasing":n(jr,Mr,Ir,Er),"string-building":n(Or,qr,zr,Dr),"tree-bfs":n(Cr,Jr,Rr,Br),"tree-bst-walk":n(Fr,Gr,Yr,Hr),"tree-dfs-global":n(Vr,Wr,Kr,Ur),"tree-dfs-iterative":n(Qr,Xr,$r,Zr),"tree-dfs-recursive":n(ni,ei,ti,ri),"two-pointers-fast-slow-inplace":n(ii,si,oi,ai),"two-pointers-one-input":n(li,ci,di,ui),"two-pointers-two-inputs":n(hi,fi,pi,gi),"xor-cancel":n(mi,wi,bi,vi)};export{ki as TEMPLATE_CODE};
