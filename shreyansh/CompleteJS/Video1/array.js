// let arr = [1,2,3,4,5]

// arr[3] = 32;
// console.log(arr);

// Array method 

// let arr = [1,2,3,4,54,18]
// push()           - add element from last
// arr.push(30)

// pop()            - remove element from last
// arr.pop()

// shift()          - remove element from first position
// arr.shift()

// unshift()        - add element from first
// arr.unshift(2)

// splice()         - ye bich me se value ko remove kr dega , isme 2 parameter pass hoge pahla parameter jaha se remove krna hai uska index and dusra parameter jitna value htana hoga utna likhenge
// arr.splice(3,10)

// console.log(arr);

// slice () - bad me padhenge 

// map()
// let arr = [1,2,3,4,5,6,7]

// newArray = arr.map(function(val){
//   // if(val>3) return val;
//   return val
// })
// console.log(newArray);

// filter(): Its return a new Array , but its return some element of main array on basis of condition it is also return only boolean

// let arr = [1,2,3,4,5,6,7]
// let newArray = arr.filter(function(val){
//   if (val>3) return true;
// })
// console.log(newArray)

// reduce() :- its return a value from main array on the basis of condition, it is make single value 

// let arr = [1,2,3,4,5,6,7]
// let newArray = arr.reduce(function(accumulator, val){
//   return accumulator+val;
// },0) // yha 0 stating value hai , jaise ki hm jb hm factorial krte the wha pe loop chalane se pahle let facto = 0 likhate the whi hai .
// console.log(newArray)

// find():-  its return one element of main array on the basis of condition 

// let arr = [
//   {name:"Ajay", age:23},
//   {name:"abhay", age:21},
//   {name:"ankit", age:19}
// ]
// let newValue = arr.find(function(val){
//   return val.age === 21;
// })
// console.log(newValue)


// question :- ek array jisme 5 element hai usme se kewal 2 value nikalana hai 
// let arr = [1,2,3,4,5]
// let [a,b,,c] = arr
// console.log(a,b,c);

// Spread operator
// let arr = [1,2,3,4,5,6,7,8]
// let newArray = [...arr]
// console.log(newArray)

// Insert "Red" and "Blue" at index 1 in this array
// let arr = ["Green", "Yellow"]
// arr.splice(1,0, "Red","Blue") // yha pr 1 index se 0 element remove kiya bole to ek bhi element  nhi hataya hai , 1 index ke bad red aur blue add kr diya hai
// console.log(arr)

//  Extract only the middle 3 element from this array
// let arr = [1,2,3,4,5,6]
// let newArray = arr.slice(1,4) // slice me pahle index se 4 index tk 3 value mil jayegi
// console.log(newArray)

//  splice vs slice 
// splice me koi new return array nhi milta hai ye main array me changes krta hai
// slice me new array milta hai 

// sort this alphabetically and then reverse it
// let names = ["Zara", "Anjun", "Mira", "Bhavya"]
// console.log(names.sort().reverse()) // kewal sort() lagane se automatically alphabetic kr deta hai
// [ 'Zara', 'Mira', 'Bhavya', 'Anjun' ]

// use map() method to square each number
// let arr = [1,2,3,4]
// let square = arr.map((value)=>(
//    value*value
// ))
// console.log(square) // [ 1, 4, 9, 16 ]

// use filter() method to keep numbers greater than 10.
// let arr = [5,12,8,20,3]
// let n = arr.filter((value)=>{
//   return value>10
// })
// console.log(n) // [ 12, 20 ]

// use reduce() to find sum of this array
// let arr = [10,20,30]
// let n = arr.reduce((accumulator,val)=>{
//   return accumulator+val;
// },0)
// console.log(n) // 60

// use find() to get the first number less than 10.
// let arr = [12, 15, 3, 8, 20]
// let n = arr.find((val)=>{
//   return val<10
// })
// console.log(n) // 3

// use some() to check if any student has scored below 35.
// let arr = [45, 60, 28, 90]
// let n = arr.some((val)=>{
//   return val < 35
// })
// console.log(n) // true

// let a = arr.every((val)=>(
//   val < 35
// ))
// console.log(a) // false

// ye dono method ( some() and every() ) hmesa boolean return krte hai

// use every() to check if all number are even:
// let arr = [2,4,6,8,10]
// let even = arr.every((val)=>(
//   val % 2 === 0
// ))
// console.log(even) // true

// Destructure this array to get firstName and lastName
// let arr = ["abhay", "Vishwakarma"]
// let [ firstName, lastName ] = arr
// console.log(firstName, lastName) // abhay Vishwakarma

// merge to array using spread operator"
// let a = [1,2]
// let b = [3,4]
// let c = [...a, ...b]
// console.log(c) // [ 1, 2, 3, 4 ]

// Add "India" to the start of this array using spread:
// let countries = ["USA", "UK"]
// let newContries = ["India", ...countries]
// console.log(newContries) // [ 'India', 'USA', 'UK' ]

// 