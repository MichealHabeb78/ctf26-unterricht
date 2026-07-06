# Individual Learning Phase: Functions, Arrow Functions, and Scope in JavaScript



## Your Goal

You will define and use your own functions in JavaScript, pass parameters, work with return values, and recognize the difference between reusable code and directly written code. You will also implement simple Arrow Functions and examine how global and local scope, using `let` and `const`, affect your variables.



## What you need

- A computer with a browser and Developer Tools or a JavaScript environment like Node.js
- An editor, for example VS Code
- An `index.html` file with embedded JavaScript or a `script.js` file
- The console for testing your results
- Optional: Paper or notes for quick sketches



## Time Schedule

- 10 Min: Prepare workspace and create file
- 20 Min: Basic Task 1
- 20 Min: Basic Task 2
- 20 Min: Basic Task 3
- 15 Min: Basic Task 4
- 20 Min: Basic Task 5
- 15 Min: Extension tasks and reflection



## Basic Tasks



### Task 1:

Write and execute your first functions **Goal:** You will define classic JavaScript functions and call them specifically.

**Instructions:**
Create a `script.js` file and, within it, create at least three classic functions using `function`:

1. A function without parameters that outputs a fixed greeting text to the console.
2. A function without parameters that describes the current learning phase with a text.
3. A function without parameters that outputs a separator line or a section title to the console.

Call all three functions multiple times in a meaningful order. Use the console to create a small, readable output.

**Expected result / Desired state:**
You have several correctly defined functions that are called without errors. A structured output appears in the console, demonstrating that you can use functions multiple times.



### Task 2:

Utilize parameters and return values **Goal:** You will pass values to functions and continue working with return values.

**Instructions:**
Create these functions one after another:

1. A function `greeting(name)` that generates a text with the passed name.
2. A function `add(a, b)` that returns the sum.
3. A function `calculateYearOfBirth(age, currentYear)` that returns a calculated result.

Test each function with several different values.
Store return values in variables and then output them to the console.
Make sure you don't just output directly from the function, but work with `return` for at least two functions.

**Expected result / Desired state:**
You have created functions with parameters, called them meaningfully, and processed return values. Your console shows comprehensible results for various inputs.



### Task 3:

Transform direct code into reusable functions **Goal:** You will identify duplicate code and replace it with reusable functions.

**Instructions:**
First, intentionally create direct code without a function, for example, for three products:

- Product name
- Price
- Quantity
- Total sum per product

Write these three calculations individually, one below the other, in your code first.
Then refactor the code:

1. Create a function `calculateTotalPrice(price, quantity)`.
2. Create a function `showProductInfo(name, price, quantity)` that generates readable output.
3. Use the functions for at least three different products.

Compare your original direct code with the version using functions. Leave both versions briefly in the code and mark them with comments.

**Expected result / Desired state:**
You have an example where you replaced repetitive code with functions. Your function-based solution is shorter, clearer, and usable for multiple datasets.



### Task 4:

Implement Arrow Functions **Goal:** You will write simple Arrow Functions and recognize the basic syntax compared to classic functions.

**Instructions:**
Take three functions from the previous tasks and rewrite them as Arrow Functions. Use:

1. An Arrow Function with two parameters
2. An Arrow Function with exactly one parameter
3. A very short Arrow Function with direct return in one line

Test each variant in the console.
Note in the code as a comment, in a short sentence, how the syntax of a classic function visibly differs from an Arrow Function.

**Expected result / Desired state:**
You have created and successfully executed several working Arrow Functions. It is clearly visible in the code which version is classic and which is written as an Arrow Function.



### Task 5:

Examine global and local scope with `let` and `const` **Goal:** You will investigate which variables are visible where, and use `let` and `const` appropriately.

**Instructions:**
Create a short script with these components:

1. A global constant, for example, for the name of a shop or an app
2. A function in which you create a local variable using `let`
3. A second function that also uses a local variable with the same name
4. A test where you try to access the local variable outside the function
5. Another test with a block `{ ... }` in which you use `let` or `const`

Document your observations directly in the code with short comments, for example:
- visible
- not visible
- usable only within the block

Intentionally change a `const` variable at least once to check what happens. Then remove the problematic code or comment it out.

**Expected result / Desired state:**
You have created a working example of global and local scope. The code comprehensively documents which variables are valid where and why `let` and `const` influence visibility.



## Extension Tasks



### Extension Task 1: Mini-Calculator with multiple functions

**Goal:** You combine several functions into a small, cohesive application.

**Instructions:**
Create a mini-calculator with these functions:

- `add(a, b)`
- `subtract(a, b)`
- `multiply(a, b)`
- `divide(a, b)`

Additionally, create a function `showCalculation(num1, num2)` that outputs all results neatly in the console.
Write at least one of the arithmetic functions as an Arrow Function.
For division, ensure a sensible handling of `0` as the second parameter.

**Expected result / Desired state:**
You have built several arithmetic functions cleanly separated, and a central function that summarizes all results.



### Extension Task 2: Function collection for an order form

**Goal:** You use functions and scope for a realistic application scenario.

**Instructions:**
Create a small script for an order. Use for this:

1. A global constant for the shop name
2. A function `calculateSubtotal(price, quantity)`
3. A function `calculateWithDiscount(sum, discountPercentage)`
4. A function `createOrderText(name, product, finalPrice)`

Use the functions for at least two orders.
Ensure that local variables are only used within the appropriate function.

**Expected result / Desired state:**
You have built a small, realistic workflow with multiple functions. The console output shows a clear text for each order with calculated values.



### Extension Task 3: Clean up and extend your function library

**Goal:** You structure your existing code better and improve reusability.

**Instructions:**
Rearrange your existing code:

- Group related functions into sections with comments
- Name functions and parameters clearly
- Remove duplicate or no longer needed code
- Add at least two more small helper functions that fit your previous tasks

Examples:
- Format text
- Calculate percentage
- Calculate price with tax
- Output names in uppercase

Test all functions collectively at the end.

**Expected result / Desired state:**
Your code is clearly structured, legibly named, and contains several reusable functions that you can test specifically.



## Important Notes

- Work step-by-step and test after every small change.
- Consistently use `console.log()` to make intermediate results visible.
- Pay attention to whether a function outputs something or returns something.
- For new values, prefer `const` if the value should not change.
- Use `let` if you explicitly want to reassign a value later.
- If an error occurs, read the error message completely and first check names, parentheses, and spelling.
- Name functions so their purpose is immediately recognizable.



## Reflection Questions

- Which of your functions could you use multiple times without copying the code?
- Where was the difference between an output with `console.log()` and a return value with `return` particularly clear to you?
- Which classic function could you easily convert into an Arrow Function?
- At what point did you notice that a variable was only locally visible?
- When was `const` more sensible than `let`?
- How would you further improve your code to make it even more reusable?



---