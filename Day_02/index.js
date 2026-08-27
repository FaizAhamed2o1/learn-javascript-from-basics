console.log("Welcome to Day 02!");

// * Variables are used to store data in javascript.
// let fruit = "Mango";
// let vegetable = "Carrot";
// fruit = vegetable;
// console.log(fruit);

// * Rules to name a variable:
/**
 * 1. Variable names must have digits or letters.
 * 2. The name can have "$" or "_".
 * 3. The first character must not be a digit.
 * 4. Can't use any reserved keywords that are only reserved for the language.
 */

// * Variable naming standards
/**
 * use camelCase. Example: userName, userId etc.
 * user snake_case. Example:
 * Name should be human readable.
 * Name should match the use case or cause.
 */

// * var, let and const specifiers
// ! When talking about these specifiers, the term "scope" comes in automatically. Since we haven't discussed about it, we will come back to it later with the scope examples. for now, we will talk about the declaration and assigning parts.
/**
 * var: it can be redeclared and reassigned.
 * let: it can not be redeclared but can be reassigned.
 * const: it can not be redeclared or reassigned.
 */

// ? example for "var":
// var address = "Dhaka";
// console.log(address);

// // redeclaring var: successful
// var address = "Chittagong";
// console.log(address);

// ? example for "let":
// let address = "Dhaka";
// console.log(address);

// // redeclaring let: gives an error
// let address = "Chittagong";
// console.log(address);

// // reassigning let: successful
// address = "Chittagong";
// console.log(address);

// ? example for "const":
// const address = "Dhaka";
// console.log(address);

// // redeclaring const: gives an error
// const address = "Chittagong";
// console.log(address);

// // reassigning const: gives an error
// address = "Chittagong";
// console.log(address);

// * Primitive and Non-primitive data types
/**
 * ------Primitive Datatypes------:
 * 1. `String` - texts like "hello"
 * 2. `number` - numeric values like 1,2,-4,0.4 etc
 * 3. `boolean` - true or false
 * 4. `undefined` - Automatically assigned when a variable is declared but has not been assigned any value. example: (let x;)
 * 5. `null` - Represents "nothing". example:(let x = null). null is usually assigned explicitly by the programmer.
 * 6. `BigInt` - Large numbers. example: (BigInt(23423423234234234))
 * 7. `Symbol` - Unique identifiers. example:(Symbol("id"))
 *
 *
 *
 * ------Non-Primitive Datatypes------
 * 1. `Object` - Collection of key-value pairs
 * 2. `Array` - Ordered list of values
 * 3. `Function` - Code that can be executed
 */

// ? Example for Object:
// let student = {
//   name: "Faiz",
//   age: 28,
//   isEnrolled: true,
// };
// console.log(student.name);

// ? Example for array:
let add = [1, 2, 3, 4, 5];
