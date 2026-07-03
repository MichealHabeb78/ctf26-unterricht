# Important Points: Functions, Arrow Functions, and Scope

## SMART Goals

1. By the end of the lesson, you can correctly define and call at least three functions and explain the difference between definition and invocation.
2. By the end of class, you can write functions with parameters and use a meaningful return value with `return` in at least three examples.
3. By the end of the lesson, you can explain the difference between direct code and reusable code using your own function example.
4. By the end of class, you can write simple Arrow Functions in basic syntax and name key differences from classic functions.
5. By the end of the lesson, you can identify global, local, and block scope in examples and explain where variables are visible.

## Important Points

- Functions encapsulate logic: define once, call many times.
- A function definition does not run automatically; only the call runs it.
- Parameters are placeholders; arguments are concrete values in a call.
- `return` sends a value back; `console.log()` only prints output.
- Without `return`, a function result is `undefined` by default.
- Reusable code with functions is easier to maintain than repeated direct code.
- Arrow Functions use `=>` and are compact for short functions.
- With Arrow Functions using `{ ... }`, `return` is usually required for returned values.
- Arrow Functions do not have their own `this` and do not have their own `arguments`.
- Scope controls visibility: global, local (function scope), and block scope.
- `let` and `const` are block-scoped and should be declared before use.

## Code Summary

- Classic function: `function name() { ... }`
- Invocation: `name()`
- Parameters/arguments: `function f(a, b) { ... }` and `f(3, 4)`
- Return value: `return ...`
- Arrow Function: `const f = (a, b) => a + b`
- Scope examples with function scope, `if` block scope, and `let`/`const`
- Comparison of direct code vs reusable function code

## 5 Understanding Questions

1. Why does defining a function not execute it yet?
2. What is the difference between a parameter and an argument?
3. Why can `console.log()` not replace a return value for further calculations?
4. When is an Arrow Function practical, and when is a classic function preferable?
5. Why is it important to keep variable visibility as small as possible?
