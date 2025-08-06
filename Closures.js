//! explame for closure
// function x() {
//   let a = 10;
//   return function y() {
//     console.log(a);
//   };
// }
// let myfun = x();
// myfun();

//! useCase + example (using setTimeout)

// function exVar() {
//   for (var i = 1; i <= 5; i++) {
//     setTimeout(() => {
//       console.log(i);
//     }, 3000);
//   }
// }
// exVar();
// //? o/p : 6 6 6 6 6

// function exlet() {
//     for (let i = 1; i <= 5; i++) {
//       setTimeout(() => {
//         console.log(i);
//       }, 3000);
//     }
//   }
//   exVar();
//? o/p 1 2 3 4 5

//! we can resolve this using let but what if interviewer asked to do it using with var

// function exOnlyVar() {
//   for (var i = 1; i <= 5; i++) {
//     function closure(x) {
//       setTimeout(() => {
//         console.log(x);
//       }, x * 3000);
//     }
//     closure(i);
//   }
//   console.log("hello world");
  
// }
// exOnlyVar();  
//? o/p 1 2 3 4 5
