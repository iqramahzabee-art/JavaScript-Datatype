// Primitive Data Type


//1. Number Data Type

let x = 2;
let y = 3;
let sum = x + y;
console.log("This is the value of X =", x);
console.log("This is the value of Y =", y);  
console.log("This is the value of sum =",sum);
console.log(typeof x);

// 2. BigInt Data Type

let big = 1234567890n;
console.log("This is a big int number =",big);

// 3 String 

const a = "bcde1234";
console.log(a);
console.log(typeof a);

// 4. Boolean

var age = 9;
var isAdult = age >= 18;
console.log(isAdult);
console.log(typeof isAdult);

// 5. Null 

let p = null;
console.log("this is p", p);
console.log(typeof p);

// 6. Undefined

let v;
console.log(v);

// 7. Symbol

let me = Symbol("acde");
console.log(me);
console.log(typeof me);


// Non-Primitive Data type


// 8. Array

let b = [5, 6, 7, 8];
console.log(b);
console.log(Array.isArray(b));

// 9. Object

let obj = {
    id : 5,
    name : "Mahbuba",
    age : 22,
}
console.log(obj);
console.log(obj.name);
console.log(typeof obj);

// 10. Function

function Mahbuba(){
    return "Assalamu Alaikum";
}
console.log(Mahbuba())

//11. Data object

let curentDate = new Date();
let currentTime = new Date().toLocaleTimeString();
console.log(currentTime);
console.log(currentDate);

// 12. Reguler Expression

let pot = /hey/;
let result = pot.test("/Hey"); 
console.log(result)