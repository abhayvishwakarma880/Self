

// let a = [1,2,3]
// let b =a; // [1,2,3]
// b.pop()

// let c = 4;
// let d = c
// d = 5;

// Truthy and falsy value
// 0, false, "", null , undefined, NaN,// document.all
// All this value is false  

// if(null == false){
//   console.log("hellow");
// }else{
//   console.log("ABhay");
// }
// if(null == false){
//   console.log("hellow");
// }else{
//   console.log("ABhay");
// }

// let x = 3;
// let y = x++;
// let z = x;
// console.log(x, y, z);

// invoked function
// (function (){
//   console.log('heyy');
// })()

// Q1. Write the difference between function declaration (statement) and function expression in term of hoisting?

// function expression 
// hellow()
// isme hoising hoti hai
// let hellow = function () {
//   console.log('hellow');
// }

// hellow()
// // isme hoisting nhi hoti hai
// statement
// function hellow(){
//   console.log('hellow');
// }

// Q- what does the ... operator mean in parameter?
// function hellow(a,b,c,d,...val){
//   console.log(a,b,c,d,val);
// }
// hellow(1,2,3,4,5,6,7,8,9,1,2,3,4,5,5,6)
// ... is a rest operator which return an array

// Q- Use rest parameter to accept any number of scores and return the total.
// function hellow(...scores){
//   let b=0;
//   scores.forEach((a)=>{
//     b=b+a
//   })
//   return b;
// }
// console.log(hellow(1,2,5));

// Q- Convert this normal function into an IIFE ( Intermediate Invoked function exression )

// (function init(){
//   console.log('hey');
// })()

// What is the use of IIFE? Name one real-world use case.
// let abhay = (function (){
//   let score = 0;
//   return {
//     getScore: function(){
//       console.log(score);
//     },
//     setScore: function(val){
//       score = val;
//     }
//   }
// })
// console.log(abhay().getScore());

// Q- Write a BMI calculator

// function bmi(weight, height){
//   return weight / (height*height);
// }
// console.log(bmi(68,1.7).toFixed(2));
// toFixed lgane se strig me convert ho jayega 

// Q- Make discount calculator using HOF ( Hight Order function )

// function discountCalculator(discount){
//   return function(price){
//     return price - price * (discount/100)
//   }
// }
// let disCounter = (discountCalculator(10))
// console.log(disCounter(200));

// Q- build a counter using Closers

// function counter (){
//   let count = 0;
//   return function(){
//     count++
//     return count
//   }
// }
// let c = counter()
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());
// console.log(c());

// let d = counter()
// console.log(d());

// (function (){
//   const password = 123456; // iske ander bna koi bhi variable bahar access nhi kr skte kyu ki ye ek private variable hota hai
//   console.log(password);
// })()
// // console.log(password);
