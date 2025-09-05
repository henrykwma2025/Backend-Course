/*
2.1.4練習
練習 A：基本條件判斷
1. 寫一個程式，檢查一個數字係咪正數。如果係正數就輸出「正數」，否則輸出「負數或零」。
*/

console.log("Q1**********")
let x = -5
if (x>0) {
    console.log("Positive number");
} else {
    console.log("Negative number");
}

console.log("Q4**********");

let score = 67;

if (score >= 90){
    console.log("Grade A");
} else if (score >= 80) {
    console.log("Grade B");
} else if (score >= 70) {
    console.log("Grade C");
} else if (score >= 60) {
    console.log("Grade D");
} else {
    console.log("Grade F");
}


let grade = score >= 90 ? "Grade A" :
            score >= 80 ? "Grade B" :
            score >= 70 ? "Grade C" : 
            score >= 60 ? "Grade D" : "Grade F";

            console.log(grade);


 console.log("Q5**********")        
 
// let month = 8
// let session = month >= 3 ? "Spring" :
//               month >= 8 ? "Summer" :
//               month >= 9 ? "Autum" : 
//               month >=12 ? "Winter":

//             console.log(session);


const month = -2;

// if (month >= 3 && month <=4){
//     console.log("Spring");
// } else if (month > 4 && month <= 8) {
//     console.log("Summer");
// } else if (month > 8 && month <= 11) {
//     console.log("Autumn");
// } else {
//     console.log("Winter");
// }


if (month <=12 && month >= 11  || month >=1 && month <=2){
    console.log("Winter");
} else if (month >=3 && month <= 4) {
    console.log("Spring");
} else if (month >=5 && month <= 8) {
    console.log("Summer");
} else if (month>=0 && month <=10){
    console.log("Autumn");
} else {
    console.log("No this month");
}
  

console.log("Q6**********")   
const personAge = 19;
const hasValidLibraryCard = true;
if (personAge >=18 && hasValidLibraryCard ) {
    console.log("Age over 18 and has valid libruary card")
} else {
    console.log("Age under 18 or not valid libray Card")
}

console.log("Q7**********")   

const isNotRaining = true;
const temp = 31
if (isNotRaining && temp >=15 && temp <=30 ) {
    console.log("Good weather and has temperature between 15 and 30 degree celes")
} else {
    console.log("Not good weather and temperature not between 15 and 30 degree celes")
}

console.log("Q8**********")   

const number = 8
const result = number % 2 == 0 ? "Even number" : "Odd number";
console.log(result);

console.log("Q9**********")   

const hour = 14
const greeting = hour >12 ? "Good afternoon" : "Good morning";
console.log(greeting);


console.log("Q10**********") 

let score1 = 80;
if (score1 === 90) {
    console.log("Full Mark");
}

console.log("Q11**********") 

const age = 25;
if (age >= 60) {
    console.log("長者折扣");
} else {
    console.log("歡迎光臨");
}

console.log("Q12**********") 

const score4 = 59;
if (score4 >= 80) {
    console.log("良好");
} else if (score4 >= 60) {
    console.log("及格");
} else {
    console.log("Failed");
}

console.log("Q13**********") 

let year = 2024;
if (year %4 === 0 && year%100 !==0 || year%400==0){
    console.log(`${year}閏年`);
} else {
    console.log(`${year}不閏年`);
}

console.log("Q14**********") 
const num1 = 10;
const num2 = 5;
let operator = "/";

if(operator === "+") {
    console.log(num1 + num2);
} else if(operator === "-") {
    console.log(num1 - num2);
} else if(operator ==="*"){
    console.log(num1*num2);
} else if (operator ==="/") {
    if(num2 !== 0) {
         console.log(num1 /num2);
    } else {
        console.log("not divide by 0");
    }
} else {
        console.log("not calculation")
}

const password = "AAA123";
const hasMinLength = password.length >=8;
const hasUpperCase = /[A-Z]/.test(password);
const hasLowerCase = /[a-z]/.test(password);
const hasNumber = /[0-9]/.test(password);
const hasCharacter = /[A-z]/.test(password);

console.log(`${password} \n ${hasMinLength} \nUpperae: ${hasUpperCase} \nLowercase: ${hasLowerCase} \nnumber: ${hasNumber} \nCharacter: ${hasCharacter}`)

console.log("Q16**********") 
const weight = 100;  // (kg)
const height = 1.7;  // (m)
const bmi = weight/(height**2);
console.log(bmi);
if (bmi < 18.5) {
    console.log("less than 18.5 less weight");
} else if (bmi <25) {
    console.log("18.5-24.9 normal");
} else if (bmi <30) {
    console.log("25-29.9 over weight");
} else {
    console.log("over 30 fat");
} 

console.log("Q17**********") 

const side1 = 5;
const side2 = 8;
const side3 = 8;

const isValidTrangle = side1 + side2 > side3 && side1 + side3 > side2 && side2 + side3 > side1;

if(isValidTrangle){
    if(side1 == side2 && side2 === side3){
        console.log("equal side trangle")
    }else if (side1 === side2 || side2 === side3 || side1 === side3){
        console.log("equal length tranigle")
    } else {
        console.log("common triangle")
    }
} else {
    console.log(" Not Triangle");
}


console.log("Q18**********") 

let spent = 1200;
if (spent >=500 && spent <=990) {
    console.log(spent * 0.9)
} else if (spent >=1000 && spent <= 1999){
    console.log(spent * 0.8)
} else if (spent >2000) {
    console.log(spent * 0.7)
}

const amount = 1500;
let finalAmount= amount;
if(amount >2000){
    finalAmount *= 0.7;
    console.log(`Original amount:$${amount}, discount $${finalAmount}`)
} else if (amount >1000){
    finalAmount *= 0.8;
    console.log(`Original amount:$${amount}, discount $${finalAmount}`)
} else if (amount >500) {
    finalAmount *= 0.9;
    console.log(`Original amount:$${amount}, discount $${finalAmount}`)
} else {
    console.log(`Original amount:$${amount}, no discount`)
}

console.log("Q19**********")  

let taxiTime = 9
if (taxiTime <= 1) {
    console.log("less than 1 hour fee $150")
} else if (taxiTime >1 && taxiTime <8){
    console.log("after 1 hour fee $10")
} else if (taxiTime > 8) {
    console.log("greater than 6 hours fee $60")
}
//
const hours = 1;
let fee;

if (hours >8) {
    fee = 60;
    console.log(`${hours} hour, dayfee$${fee}`);
} else {
    fee = 15 + (hours-1) *10;
    console.log(`$${hours} hour, fee $${fee}`);
}


console.log("Q20**********")  

let studentResult = 60;
if (studentResult >= 60) {
    console.log("Passed");
} else if (studentResult <60) {
    console.log("Failed")
}

const math = 75;
const english = 80;
const science = 65;

const average = (math + english + science) / 3;
const hasFailingGrade = math < 40 || english < 40 || english < 40 || science < 40;

if(average >=60 && !hasFailingGrade){
    console.log("Up level");
} else {
    console.log("not level")
}