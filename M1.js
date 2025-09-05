// let name = "Henry"
// console.log(name.length);

// let greeting = "Good morning";
// console.log(name); // John
// console.log(name.length);  // 4
// console.log(name.trim()); // John
// console.log("     p  ter  ".trim()); //p  ter

// let paragraph = "    Hello my   "
// console.log(paragraph.trim());  //Hello my

// let word = "Backend";
// console.log(word[0]);  //B
// console.log(word[7]);  //undefined


// let a = "Apple";
// let b = "apple";
// console.log(a === b);  //false
// console.log(a.toLowerCase() === b.toLowerCase());  //true

// let greeting1 = "Hello";
// let name1 = "John";
// console.log(greeting1 + "," + name1 + ".");  //Hello,John
// console.log(`${greeting1}, ${name1}.`);  //Hello, John.
// console.log(greeting1 + ", \n  \"" + name1 + ",");

// // Escape character
// // \n --> next line
// // \t  ---> tab
// // \"  ----> add double quote
// // \'  -----> add single quote
// // \\ ------> add \

// console.log(`${greeting1}, \t ${name1}.`);

// if statement

// let weather = "summy";

// if (weather === "raining") {
//     console.log("Bring umbella");
// } else {
//     console.log("Not require");
// }

// if (true) {
//     console.log("Bring umbella");
// } else {
//     console.log("Not require");
// }

// let score = 50;

// if (score >= 80 && score <=100){
//     console.log("Grade A");
// } else if (score >= 80 && score <90){
//     console.log("Grade B");
// } else if (score >= 70 && score <80){
//     console.log("Grade C");
// } else {
//     console.log("failed.");
// }

// let age = 20;
// let status = age >= 18 ? "Adult" : "Not Adult";
// console.log(status);

// let status1;
// if (age >=  18) {
//     status1 = "Adult";
// } else {
//     status1 = "Not Adult";
// }

// console.log(status);

// let score = 70;

// let grade = score >= 90 ? "A" :
//             score >= 80 ? "B" :
//             score >= 70 ? "C" : "F";

//             console.log(grade);

// Switch

// const dayOfWeek = 8;
// let dayName;

// switch (dayOfWeek) {
//     case 1:
//         dayName = "Monday";
//         break;
//     case 2:
//         dayName = "Tuesday"
//     case 3:
//         dayName = "Wednesday";
//         break;
//     case 4:
//         dayName = "Thursday"
//     case 5:
//         dayName = "Friday";
//         break;
//     default:
//         dayName = "Not valid day"
 
// }

// console.log(dayName);


function checkWeek(day) {   
let dayName;

switch (day) {
    case 1:
        dayName = "Monday";
        break;
    case 2:
        dayName = "Tuesday"
    case 3:
        dayName = "Wednesday";
        break;
    case 4:
        dayName = "Thursday"
    case 5:
        dayName = "Friday";
        break;
    default:
        dayName = "Not valid day"
    }   
    return dayName;
}

console.log(checkWeek(4));


