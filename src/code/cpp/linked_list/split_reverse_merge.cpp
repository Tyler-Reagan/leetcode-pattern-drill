using namespace std;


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
