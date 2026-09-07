/**
 * ! 1. What will be the output of this code snippet and why?
let day = "Monday";

switch (day) {
   case "monday":
       console.log("It's the start of the week.");
       break;
   default:
       console.log("It's a normal day.");
}
 */

// Note: The output of the code snippet will be the output from the "default" condition. because, the comparison of strings in "case" statement is case sensitive. The day we have in the variable is capitalized. the day we're comparing it to isn't. That's why the Monday in the variable and the monday inside the "switch case" doesn't match. So, it will go to the default condition.

/**
 * ! 2. Build an ATM Cash Withdrawal System
Rajan goes to the Axis bank ATM. He enters an amount to withdraw. The ATM only allows multiples of 100. Print “Withdrawal successful” if valid, otherwise print “Invalid amount”.
 */
// let amount = 2001;
// if (amount % 100 === 0) {
//   console.log("Withdrawal Successful");
// } else {
//   console.log("Invalid amount");
// }

/**
 * ! 3. Build a Calculator with switch-case
Write a simple calculator that takes an operator (+, -, , /, %) as input, and performs the operation on two numbers. Print the output on the console.
 */
// let firstNumber = 10;
// let secondNumber = 5;
// let operator = "*";
// switch (operator) {
//   case "+":
//     console.log(firstNumber + secondNumber);
//     break;
//   case "-":
//     console.log(firstNumber - secondNumber);
//     break;
//   case "*":
//     console.log(firstNumber * secondNumber);
//     break;
//   case "/":
//     console.log(firstNumber / secondNumber);
//     break;
//   case "%":
//     console.log(firstNumber % secondNumber);
//     break;
//   default:
//     console.log("Invalid operator");
// }

/**
 * ! 4. Pay for your movie ticket
Imagine, the INOX charges ticket prices based on age:

Children (<18 years): $3
Adults (18 - 60 years): $10
Seniors (60+ years): $8
Write a program that prints the ticket price based on the person’s age.
 */
// let age = 62;
// if (age <= 17) {
//   console.log("Ticket price is: $3");
// } else if (age > 17 && age <= 61) {
//   console.log("Ticket price is: $10");
// } else {
//   console.log("Ticket price is: $8");
// }

/**
 * ! 6. Which Triangle?
A triangle has 3 sides. A Triangle type is determined by its sides:

All sides equal is called, Equilateral Triangle.
Two sides equal is called, Isosceles Triangle.
All sides different is called, Scalene Triangle.

Take the sides of a triangle as input and write a program to determine the triangle type. Change the inputs everytime manually to see if the output changes correctly.
 */
let sideA = 3;
let sideB = 3;
let sideC = 5;
if (sideA === sideB && sideB === sideC) {
  console.log("It's an Equilateral Triangle");
} else if (sideA === sideB || sideA === sideC || sideB === sideC) {
  console.log("It's a Isosceles Triangle");
} else {
  console.log("It's a Scalene Triangle");
}
