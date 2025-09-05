//Exercise A

let schoName = '香港大學';
let studentCount = 1000;
studentCount = 1200;
console.log(schoName, studentCount);

//Exercise B
// 1. const
// 2. let
// 3. const
// 4. let
// 5. let

//Exercise C

// 1. const change to let
// 2. userName instead of user name
// 3. if (message = true)

//Exercise D

const name = '外層';
function outer() {
    const name = "外函數";

    function inner(){
        const name = "內函數";
        console.log(name);          // 內函數
    }
    inner();
    console.log(name);          // 外函數
}

outer();
console.log(name);  //外層

/*
1 -》內函數
2 -》外函數
3 -》外層
*/


//Exercise F

// Ex.1
const schoolName = '香港大學';
let currentSemester = "2024 Spring";
let totalStudents = 30;
const maxStudentsPerClass = 10;
let IsSystemactive = true;

//Ex.2
let productPrice = 299;
let quality = 5;
let totalPrice = productPrice * quality;
console.log(totalPrice);
if (totalPrice > 500) {
    totalPrice = totalPrice * 0.9
    
}
console.log("total price:" + totalPrice);

//Ex.3

const celsiusTemp = 30;
let fahrenheitTemp = (celsiusTemp *9) / 5 + 32;
console.log("攝氏溫度 :"+ celsiusTemp + " = " + "華氏溫度:" + fahrenheitTemp );
