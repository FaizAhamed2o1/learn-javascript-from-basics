// * ----- Control Flow in Javascript -----

// * "if-else" statement
// ? example 1:
// let catchingBus = true;
// if (catchingBus) {
//   console.log("I will reach on time");
// } else {
//   console.log("I will be late");
// }

// ? example 2:
// let age = 17;
// if (age >= 18) {
//   console.log("You are eligible to vote");
// } else {
//   console.log("You are not eligible to vote");
// }

// * "if, else if, else" statement
// ? example 1: Let's build a grading system
// // if score is >= 90, Grade A
// // if score if >= 80, Grade B
// // If score if >= 70, Grade C
// // Fail
// let score = 95;
// if (score >= 90) {
//   console.log("Grade A");
// } else if (score >= 80) {
//   console.log("Grade B");
// } else if (score >= 70) {
//   console.log("grade C");
// } else {
//   console.log("Fail");
// }

// * nested "if else"
// ? example 1:
const condition = true;
const innerCondition = false;
if (condition) {
  console.log("outer if");
  if (innerCondition) {
    console.log("inner if");
  } else {
    console.log("inner else");
  }
} else {
  console.log("Outer else");
}

// * switch case
// ? Example 1:
// let position = 10;
// switch (position) {
//   case 1:
//     console.log("Print 1");
//     break;
//   case 2:
//     console.log("Print 2");
//     break;
//   case 3:
//     console.log("Print 3");
//     break;
//   case 4:
//     console.log("Print 4");
//     break;
//   default:
//     console.log("Nothing is matched");
// }

// ? Example 2: Detech a day based on number
// let day = 6;
// switch (day) {
//   case 1:
//     console.log("Monday");
//     break;
//   case 2:
//     console.log("Tuesday");
//     break;
//   case 3:
//     console.log("Wednesday");
//     break;
//   case 4:
//     console.log("Thursday");
//     break;
//   case 5:
//     console.log("Friday");
//     break;
//   case 6:
//     console.log("Saturday");
//     break;
//   case 7:
//     console.log("Sunday");
//     break;
//   default:
//     console.log("Invalid day number.");
// }

// ? Example 3: Cases don't always have to be a number
// let name = "adadasda";
// switch (name) {
//   case "faiz":
//     console.log("You're faiz");
//     break;
//   case "asha":
//     console.log("You're asha");
//     break;
//   default:
//     console.log("You're not a family member.");
// }

// ?
