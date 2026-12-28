using namespace std;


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
