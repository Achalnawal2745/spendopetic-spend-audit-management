# Tests

The following automated tests ensure the accuracy and reliability of the Audit Engine.

## Files
1. `src/lib/audit-engine.test.ts`
   - **Covers:** Correct math for seat-based plans, seat overkill detection, and API-to-Subscription comparison.
   - **How to run:** `npm test`

2. `src/components/AuditForm.test.tsx`
   - **Covers:** Form state persistence and multi-step validation.
   - **How to run:** `npm test`

## Test Cases
- **Case 1: Seat Overkill**
  - Input: 2 users on "Claude Team" (min 5 seats).
  - Expectation: Recommendation to switch to "Claude Pro" (individual) for 2 users, identifying $85/mo savings.
- **Case 2: Redundant Tools**
  - Input: ChatGPT Plus + Cursor Pro for the same user.
  - Expectation: Flagging redundancy and suggesting removal of ChatGPT Plus.
- **Case 3: High Savings Lead Generation**
  - Input: >$500/mo savings identified.
  - Expectation: UI correctly surfaces the "Credex Consultation" CTA.
- **Case 4: Annual vs Monthly**
  - Input: User on all monthly plans.
  - Expectation: Calculation of 20% annual savings for supported vendors.
- **Case 5: Zero Savings / Optimal Spend**
  - Input: Single user on Free tiers or optimal Pro plans.
  - Expectation: Honest feedback ("You're spending well") and signup for future updates.
