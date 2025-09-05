//Exercise A
//  Q1
const score = 95;
console.log(typeof score);   //number
const studentName = "Li Siu Ming";
console.log(typeof studentName);  // string
const isPassed = true;
console.log(typeof isPassed); //boolean
let grade;
console.log(typeof grade);  //undefined
const scholarship = null;
console.log(typeof scholarship);  // object


//Q3
console.log("___________");
console.log(typeof 42);   // number
console.log(typeof "42");  //string
console.log(typeof true);   // boolean
console.log(typeof undefined); // undefined
console.log(typeof null); // object

//Exercise B
// Q4
console.log("___________");

const str1 = "100";
console.log(Number(str1));  //100
const str2 = "3.14";
console.log(Number(str2));  //3.14
const str3 = "0";
console.log(Number(str3));  //0

// Q5
console.log("___________");

const num1 = "42";
console.log(typeof num1);
const num2 = "0";
console.log(typeof num2);
const num3 = "-15";
console.log(typeof num3);

const num4 = 10;
let tmp = String(num4);
console.log(typeof tmp);
console.log(tmp);

// Q6
// Truthy
console.log("___________");
Boolean(1);
console.log(Boolean(1));  // true
Boolean("hello")
console.log(Boolean("hello"));  //true
// Falsy
Boolean(0)
console.log(Boolean(0));  //false
Boolean("")
console.log(Boolean("")); //false
Boolean(null)
console.log(Boolean(null)); //false
Boolean(undefined)
console.log(Boolean(undefined));  //false
Boolean(NaN)
console.log(Boolean(NaN));  //false
Boolean(false)
console.log(Boolean(false));  //false
Boolean(-0)
console.log(Boolean(-0));  //false

//Exercise C
// Q7
console.log("___________");
const price = "50";
const tax = 5;
total = Number(price) + tax;
console.log("總價：" + total);

// Exercise D
// Q9
console.log("___________");
function getDataType(param){
    return typeof param;
}
console.log(getDataType(123));      // "number"
console.log(getDataType("Hello"));  // "string"
console.log(getDataType(true));      // "boolean" 
console.log(getDataType({ a: 1 }));  // "object" 
console.log(getDataType([1, 2]));    // "object" 
console.log(getDataType(null));      // "object" 
console.log(getDataType(undefined)); // "undefined" 
console.log(getDataType(function() {})); // "function" 

// Sir Answer
function getType(value){
  return typeof value;
}


// Q10
console.log("___________");

function validateAge(ageInput) {
  // 1. 嘗試將輸入轉換為數字
  const age = Number(ageInput); // <<!nav>>Number()<<!/nav>> 可以處理數字字串和字串

  // 2. 檢查是否為 NaN（非數字）
  if (isNaN(age)) {
    return "年齡不是一個有效的數字。"; // 處理非數字輸入
  }

  // 3. 檢查年齡是否在有效範圍內（0 到 150）
  if (age < 0 || age > 150) {
    return "年齡必須在 0 到 150 之間。"; // 處理超出範圍的數字
  }

  // 4. 如果通過所有檢查，則為有效年齡
  return "年齡有效。";
}

// 範例使用方法：
let userInput1 = "25"; // 有效數字
let userInput2 = "abc"; // 非數字
let userInput3 = "170"; // 超出最大年齡
let userInput4 = "-10"; // 小於最小年齡
let userInput5 = "0";   // 有效數字

console.log(`輸入「${userInput1}」的結果：` + validateAge(userInput1)); // 預期：年齡有效。
console.log(`輸入「${userInput2}」的結果：` + validateAge(userInput2)); // 預期：年齡不是一個有效的數字。
console.log(`輸入「${userInput3}」的結果：` + validateAge(userInput3)); // 預期：年齡必須在 0 到 150 之間。
console.log(`輸入「${userInput4}」的結果：` + validateAge(userInput4)); // 預期：年齡必須在 0 到 150 之間。
console.log(`輸入「${userInput5}」的結果：` + validateAge(userInput5)); // 預期：年齡有效。

//Sir Answer
// age = 18
function isValidAge(age) {
  const n = Number(age);
  const checkIsNan = Number.isNaN(n);
  const isBiggerThan0 = n >=0;
  const isSmallerThan150 = n <= 150;

  return !checkIsNan && isBiggerThan0 && isSmallerThan150;
                                                                                                                                                                           
}

console.log(isValidAge(160));

// Q11
console.log("___________");
function safeAdd(a, b) {
  // 檢查 a 和 b 是否皆為數字
  if (typeof a === 'number' && typeof b === 'number') {
    return a+b // 若皆為數字，則進行加法運算
  } else {
    return "錯誤：參數必須皆為數字"; // 若非數字，則回傳錯誤訊息
  }
}

//Sir answer

// a = "1" b= 2
function safeAdd(a, b) {
  //1. check first value is valid number
  const x = Number("1");

  //2. check second value is valid number
  const y = Number(2);

  if (Number.isNaN(x) || Number.isNaN(y)){
    return "Invalid number";
  }
  return x + y;
}

let a = 10;
let b = 3
console.log(a%b);
console.log(a ** b);

// && ---> AND
console.log(true && true);
console.log(true && false);
console.log(false && true);
console.log(false && false);

// ||  --> OR

console.log(true || true);
console.log(true || false);
console.log(false || true);
console.log(false || false);

 // ! ---> NOT

console.log(!true);
console.log(!false);

let result = 11/3;
console.log(result);  // 3.6666666666666665
console.log(Math.floor(result));  // 3
console.log(Math.ceil(result));  // 4

console.log(Math.round(result));  // 4
console.log(result.toFixed(2));  //3.67

console.log("9" > "10");
