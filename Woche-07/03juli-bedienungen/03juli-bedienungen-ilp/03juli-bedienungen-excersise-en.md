# Individual Learning Phase: Program Flow with Conditions and Loops



## Your Goal

You will develop small console programs step by step, using them to confidently apply conditions, comparison and logical operators, nested if-else structures, as well as for- and while-loops. In the end, you will have created a small, coherent mini-system for order checking and evaluation.



## What you need

- A computer with your development environment
- A programming language of your choice or the language used in the course
- The ability to execute programs and test inputs
- An editor for short notes on test results



## Time Planning

- 10 minutes: Task 1
- 15 minutes: Task 2
- 20 minutes: Task 3
- 25 minutes: Task 4
- 25 minutes: Task 5
- 25 minutes: Extension tasks or rework, tests, and reflection



## Basic Tasks



### Task 1:

Check Order Value **Goal:** You control the program flow with a simple if-else statement.

**Assignment:** Create a program that accepts an order value as a number. Check if the order value is at least 50.
- If yes, output: "Free shipping".
- If no, output: "Shipping costs apply".
Additionally, extend the output with the entered order value. Test your program with at least 3 different values, for example, below 50, exactly 50, and above 50.

**Expected Result / Target State:** A runnable program that generates exactly one suitable output depending on the order value and behaves correctly with the test values.



### Task 2:

Discount with Comparison and Logical Operators **Goal:** You combine multiple conditions meaningfully.

**Assignment:** Extend your program for a discount check. Use the following inputs:
- Order value
- Customer type (`standard` or `premium`)

Implement the following rules:
- 10% discount if the order value is at least 100
- or 5% discount if the customer type is `premium` and the order value is at least 50
- otherwise no discount

Finally, output:
- Order value
- Customer type
- whether a discount is granted
- which discount level applies

Use comparison operators and at least one logical operator. Test multiple combinations.

**Expected Result / Target State:** A program that correctly evaluates different inputs and outputs the discount decision comprehensibly.



### Task 3:

Approve or Block Order **Goal:** You implement a simple nesting of conditions.

**Assignment:** Create a new program or extend your existing program with an approval check for orders. Use the following inputs:
- Order value
- Item stock level
- Payment status (`paid` or `open`)

Implement this logic:
- If stock level is greater than 0, continue checking
  - If payment status is `paid`, output: "Order approved"
  - Else output: "Order blocked: Payment open"
- If stock level is 0 or less, output: "Order blocked: Not in stock"

Additionally, extend the program with a second output:
- If the order value is over 200, a message should appear: "Manual review recommended"

Ensure that the main decision runs through the nested condition.

**Expected Result / Target State:** A program with clear nested decision logic that correctly approves or blocks orders depending on stock and payment.



### Task 4:

Evaluate Multiple Orders with a for-loop **Goal:** You use a for-loop for repeated checks.

**Assignment:** Simulate checking 5 orders.
For each order, you consecutively input:
- Order value
- Stock level
- Payment status

Use a for-loop so that the same check is performed 5 times. For each order, a short status message should appear, for example:
- "approved"
- "blocked: Payment open"
- "blocked: Not in stock"

Additionally, count:
- how many orders were approved
- how many were blocked

Output a summary at the end of the loop.

**Expected Result / Target State:** A program that processes 5 orders consecutively and displays a correct overall overview at the end.



### Task 5:

Input Menu with while-loop **Goal:** You control repetitions with a while-loop.

**Assignment:** Create a simple console menu with these options:
1. Check new order
2. Show daily statistics
3. End program

Use a while-loop so that the menu is displayed until you select "3".
If you select "1", exactly one order should be checked. Use the same logic as in the previous tasks.
If you select "2", the current number of approved and blocked orders should be displayed.
If you select "3", the program ends with a closing message.
If another input is made, a clear error message should appear, and the menu should be displayed again.

**Expected Result / Target State:** A runnable, repeatable menu program that processes inputs, stores statistics, and only terminates when "3" is selected.



## Extension Tasks



### Extension Task 1: Robust Input Validation

**Goal:** You make your program more robust for everyday use and avoid faulty inputs.

**Assignment:** Supplement your menu program so that invalid inputs are caught. Examples:
- negative order value
- invalid payment status
- empty customer type
- menu selection outside of 1 to 3

Ensure that in such cases, a clear message appears, and input is possible again.

**Expected Result / Target State:** Your program reacts stably to typical erroneous inputs and does not crash uncontrollably.



### Extension Task 2: Combine Discount and Approval

**Goal:** You connect several previously separate program parts into a complete check.

**Assignment:** Integrate the discount logic from Task 2 into the order check from Task 5. If an order is approved, additionally display:
- whether a discount is granted
- which discount level applies
- what the final amount is after the discount

Ensure that the discount calculation is only meaningfully output if the order is approved at all, or at least fully checked.

**Expected Result / Target State:** A coherent program that comprehensibly combines approval, discount, and output of the final amount.



### Extension Task 3: Create Weekly Overview

**Goal:** You use loops for simple evaluation over multiple runs.

**Assignment:** Simulate 7 days. For each day, you specify how many orders were approved and how many were blocked. Use a loop for this.
At the end, create a weekly overview with:
- Total number of approved orders
- Total number of blocked orders
- A note indicating whether the week was rather successful
  - successful if more approved than blocked
  - critical if an equal number or more blocked orders than approved orders are present

**Expected Result / Target State:** A simple but complete evaluation over several days with a clear final assessment.



## Important Notes

- Work on each task executably and testably before moving on to the next.
- Test each condition with multiple inputs, especially boundary values like 0, 50, 100, and 200.
- Ensure that each output is clearly formulated.
- Use descriptive variable names.
- If something doesn't work, simplify the last step and test again.
- Save functional intermediate states before implementing major extensions.



## Reflection Questions

- Where did you use simple conditions, and where was nesting more appropriate?
- Which comparison and logical operators did you use?
- When was the for-loop more suitable than the while-loop?
- Which inputs were particularly important for testing?
- Where was your program still prone to errors before you added input validation?
- What would you implement as the next meaningful expansion step?



---