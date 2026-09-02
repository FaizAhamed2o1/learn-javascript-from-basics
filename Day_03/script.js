console.log("Welcome to Day 03!");

// * Operators and Expressions
// Operators - symbols like +, -, *, /
// Operands - something that our symbols work in. Like "a + b", here "a" and "b" are operands.
// Expressions - Something which results to a value. So, "a + b" here is an expression. There are 2 types of expressions. Assignment expression like "a = 2" and Evaluating expression like "a + b"

// * Types of operators
// 1. Arithmetic Operators: +, -, *, /, %, **
// 2. Assignment Operators: =, +=, -=, *=, /=, %=, **=
// 3. Comparison Operators: ==, ===, !=, !==, >, <, >=, <=
// 4. Logical Operators: &&, ||, ??, !
// 5. Bitwise Operators: &, |, ^, ~, <<, >>, >>>
// 6. Conditional / Ternary Operator: ? :
// 7. Unary Operators: ++, --, +, -, !
// 8. Binary Operators: +, -, *, /, %, ==, >, <, etc.
// 9. String Operators: + (concatenation), +=
// 10. Type Operators: typeof, instanceof

// * Arithmetic Operators
let a = 10;
let b = 20;
console.log(a + b);
console.log(a - b);
console.log(a * b);
console.log(a / b);
console.log(a ** b); // This is exponential operator. or in easy english, "to the power" operator.
console.log(a % b); // This is remainder operator.

// ! if we try to add a string with a number, it will concatenate the number with the string. for example:
let personName = "faiz";
let age = 28;
console.log(personName + age);

// ? examples on post increment
// // so what happens in post increment is, it first returns the value and then increases it. so in the 38th line the value is still 5. because it's still returning the value. after returning the value on line 38, it will increment. that's why in the console.log in line 39 it shows the incremented value which is 6.
// let count = 5;
// console.log(count++);
// console.log(count);

// ? example on pre increment
// // In pre increment, the value is first incremented, and then reutrned. that's why in line 44, we can see the incremented value which is 6. and since the value was already incremented in the 44th line, the 45th line shows the same value.
// let count = 5;
// console.log(++count);
// console.log(count);

// * Assignment operators
// // normal assignment operator
// let x = 10;

// // increase and assign operator
// // instead of writing x = x + 5, we can write-
// x += 5;
// // This increases the value of x by 5 and assigns the increased value to the variable named x.
// ! we can also do -=, *=, %= and **= as shorthands

// * Comparison operators

//  strict equal operators and loosely equal operators
// ? Loosely equality operator example
// note: The loosely equal opearator checks only for the equality of the values but not their types. as example:
// console.log(0 == false); // true
// console.log(3 == "3"); // true
// // Here we can see that they both are not the same values since their data types are totally different but we are getting the output saying 'true'. That's because the loosely equal operator is checking if the values are same and doesn't care about their data type.

// ? strict equality operator example
// note: The strict equal opearator checks for both the equality of the values and their types. as example:
// console.log(0 === false); // false
// console.log(3 === "3"); // false
// console.log(3 === 3); // true
// console.log(false === false); // true

// ! If at any side of the strictly equality operator is NaN, it will always return false.
// ? example:
// console.log(NaN === NaN); //false

// ! Comparing two objects with strictly equality operator will return false.
// ? example:
// let obj1 = {
//   name: "faiz",
// };
// let obj2 = {
//   name: "faiz",
// };
// console.log(obj1 === obj2); // false
// note: Despite being the very same objects, why this happens is, the variable for the object doesn't store the value or the object itself. it stores the memory location the object is stored in. So, when we're comparing the two object variables like this, we actually are comparing two memory addresses which are never the same. That's why it returns false.

// * strictly and loosely not equal operators.

// Note: like equality operators, we also have not equal check operators with two segments. Strictly and loosely. strictly will be "!==" and loosely will be "!="

// * Greater than, smaller than, greater than equal and smaller than equal operators
// // greater than
// 3 > 2;
// // greater than equal
// 4 >= 5;
// // smaller than
// 4 < 5;
// // smaller than equal
// 4 <= 5;

// * logical operators
// Logical opearators are something that we usually use with the boolean values. and when we use them with boolean values, we get back boolean values too.

// * logical and "&&" operator
// note: The logical and operator returns the first operand if it is false or it can be converted into false (like 0, empty string, null etc). if the first operand can't be converted into false, it will return the second operand. example:
// console.log(false && true); // false
// console.log(true && false); // false
// console.log("" && 34); // ""
// console.log(34 && 44); // 44 since 34 can't be converted to a false.

// * logical or "||" operator
// note: The logical or operator returns the first operand if it is true or it can be converted into true. if the first operand can't be converted into true, it will return the second operand. example:
// console.log(false || true); // true
// console.log(true || false); // true
// console.log("" || 34); // 34
// console.log(34 || 44); // 34 since 34 can be converted to true.

// * Negation operator "!"
// Note: This operator just inverses false to true and true to false.
// console.log(!false); // true
// console.log(!true); // false

// * Nullish coalesing operator "??"
// Note: So here, if the first operator is either null or undefined, it returns the second operator. else it returns the second operator.example:
// let a1 = null ?? 1; // 1
// let a2 = undefined ?? 3; // 3
// const a3 = false ?? "Faiz"; // false because it returns the second value only and only if the first value is null or undefined.

// * Conditional ternary operator "?"
// Note: The ternary operator is a compact way to write a simple if-else statement.
// Syntax: condition ? expressionIfTrue : expressionIfFalse
// Example:
// let age = 18;
// let message = age >= 18 ? "Adult" : "Minor";
// console.log(message); // Adult
// It checks the condition first. If the condition is true, the first expression runs; otherwise, the second one runs.
// ? It is useful when we want a short conditional value assignment.

// * Bitwise operators
// Note: Bitwise operators work on the binary representation of numbers.
// JavaScript converts numbers to 32-bit signed integers before applying these operations.
// They are useful for low-level tasks like masking, permissions, and flags.

// ? 1. Bitwise AND (&)
// // Returns 1 only where both bits are 1.
// console.log(5 & 3); // 1
// // 0101
// // 0011
// // ----
// // 0001

// ? 2. Bitwise OR (|)
// // Returns 1 where at least one bit is 1.
// console.log(5 | 3); // 7
// // 0101
// // 0011
// // ----
// // 0111

// ? 3. Bitwise XOR (^)
// // Returns 1 where bits are different.
// console.log(5 ^ 3); // 6
// // 0101
// // 0011
// // ----
// // 0110

// ? 4. Bitwise NOT (~)
// // Flips every bit.
// console.log(~5); // -6

// ? 5. Left Shift (<<)
// // Moves bits to the left and adds zeros at the end.
// console.log(5 << 1); // 10

// ? 6. Right Shift (>>)
// // Moves bits to the right and keeps the sign.
// console.log(5 >> 1); // 2
// console.log(-5 >> 1); // -3

// ? 7. Zero Fill Right Shift (>>>)
// // Moves bits to the right and fills with zeros.
// console.log(-5 >>> 1); // 2147483645

// ! Important: Bitwise operators are not commonly used in everyday JavaScript logic. They are more relevant in performance-sensitive and bit-level programming.

// * Grouping operator "()"
// note: It controls the precedence of evaluation or execution in an expression. example:
// let p = 1;
// let q = 2;
// let r = 3;

// console.log(p + q * r); // 7
// // using the group operator
// console.log((p + q) * r); // 9 because the grouping operator has the highest precedence

// * Typeof operator "typeof"
// Note: It's an operator which returns a string which returns a string which specifies the type of an operand. example:
// console.log(typeof 45); // number
// console.log(typeof "Faiz"); // string
// console.log(typeof false); // boolean
// console.log(typeof [2, 3, 4, 5]); // object because in JS, an array is also a type of object.

// ! Javascript returns the typeof for null an object.
// console.log(typeof null); // object
