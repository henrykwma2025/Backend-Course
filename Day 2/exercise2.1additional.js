// // Question 1
// console.log("############ Q1 ##############");
// const length = 15;
// const width = 8;
// const area = length * width
// console.log(area);

// // Question 2
// console.log("############ Q2 ##############");

// let applePrice = 12;
// let x = 100 -(3 * 12);
// console.log(x);

// // Question 3
// console.log("############ Q3 ##############");

// let z = 17 % 5 ;
// console.log(z);

// // Question 4
// console.log("############ Q4 ##############");

//  let v = 2 ** 8
//  console.log(v);

//  // Question 5
// console.log("############ Q5 ##############");

// let score = 80;
// let finalScore = (score + 15 - 10) * 2;
// console.log(finalScore);

// // Question 6
// console.log("############ Q6 ##############");
// let money = 1000;
// let finalMoney = money - 250 + 100;
// console.log(finalMoney);

// // Question 7
// console.log("############ Q7 ##############");
// console.log( 10 > 5);
// console.log("10" === 10);
// console.log("apple" === "Apple");
// console.log(15 >= 15);

// // Question 8
// console.log("############ Q8 ##############");
// // == less verif (diff data type)
// // === strick verif (same data type)

// // Question 9
// console.log("############ Q9 ##############");
//  let personAge = 17;
//  let hasParent = true;
//  if (personAge >= 18 || hasParent) {
//     console.log("Enter watching movie");
//  }

// // Question 10
// console.log("############ Q10 ##############");

// console.log ( true && false || true);
// console.log(!(10>5));
// console.log ( false || true && false);

// // Question 11
// console.log("############ Q11 ##############");
// let age1 = 25;
// if (age1 === 18){
//     console.log("剛成年");
// }

// // Question 12
// console.log("############ Q12 ##############");
// let result = 5 * 3 ;
// console.log(result);

let name = "John";
let greeting = "Good morning";
console.log(name); // John
console.log(name.length);  // 4
console.log(name.trim()); // John
console.log("     p  ter  ".trim()); //p  ter

let paragraph = "    Hello my   "
console.log(paragraph.trim());  //Hello my

let word = "Backend";
console.log(word[0]);  //B
console.log(word[7]);  //undefined


let a = "Apple";
let b = "apple";
console.log(a === b);  //false
console.log(a.toLowerCase() === b.toLowerCase());  //true

let greeting1 = "Hello";
let name1 = "John";
console.log(greeting1 + "," + name1 + ".");  //Hello,John
console.log(`${greeting1}, ${name1}.`);  //Hello, John.