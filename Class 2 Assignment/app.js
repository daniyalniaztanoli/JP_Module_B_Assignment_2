// q no 1

// let studentName = "Muhammad Daniyal";

// const english = 85;
// const math = 90;
// const science = 78;
// const computer = 88;
// const urdu = 80;

// const totalMarks = english + math + science + computer + urdu;

// const percentage = (totalMarks / 500) * 100;

// let grade;

// if (percentage >= 80) {
//     grade = "A+";
// } else if (percentage >= 70) {
//     grade = "A";
// } else if (percentage >= 60) {
//     grade = "B";
// } else if (percentage >= 50) {
//     grade = "C";
// } else {
//     grade = "Fail";
// }

// document.write(`
//     <h1>Mark Sheet</h1>
//     <p><b>Name:</b> ${studentName}</p>
//     <p>English: ${english}</p>
//     <p>Math: ${math}</p>
//     <p>Science: ${science}</p>
//     <p>Computer: ${computer}</p>
//     <p>Urdu: ${urdu}</p>
//     <h3>Total Marks: ${totalMarks}</h3>
//     <h3>Percentage: ${percentage}%</h3>
//     <h3>Grade: ${grade}</h3>
// `);
// q no 2

// function myReduce(arr, callback, initialValue) {

//     let accumulator;
//     let startIndex;

//     if (initialValue !== undefined) {
//         accumulator = initialValue;
//         startIndex = 0;
//     } else {
//         accumulator = arr[0];
//         startIndex = 1;
//     }

//     for (let i = startIndex; i < arr.length; i++) {
//         accumulator = callback(accumulator, arr[i]);
//     }

//     return accumulator;
// }

// let numbers = [1, 2, 3, 4];

// let sum = myReduce(numbers, function (acc, current) {
//     return acc + current;
// }, 0);

// console.log("Sum:", sum);

// let multiply = myReduce(numbers, function (acc, current) {
//     return acc * current;
// }, 1);

// console.log("Multiplication:", multiply);
// q no 3

// let arr = [1, 2, 3, 4, 5];

// for (let i = 0; i < arr.length / 2 ; i++) {

//     let temp = arr[i];

//     arr[i] = arr[arr.length - 1 - i];

//     arr[arr.length - 1 - i] = temp;
// }

// console.log(arr);
// q no 4

// let arr1 = [1, 2, 3];
// let arr2 = [4, 5, 6];

// let mergedArray = [];

// for (let i = 0; i < arr1.length; i++) {
//     mergedArray[mergedArray.length] = arr1[i];
// }

// for (let j = 0; j < arr2.length; j++) {
//     mergedArray[mergedArray.length] = arr2[j];
// }

// console.log(mergedArray);
// q no 5

// let sentence = "hello world";

// let words = sentence.split(" ");

// let reversedSentence = "";

// for (let i = words.length - 1; i >= 0; i--) {

//     reversedSentence += words[i];

//     if (i !== 0) {
//         reversedSentence += " ";
//     }
// }

// console.log(reversedSentence);
// q no 6

// //1
// console.log(a);
// var a = 10; // undefined 

// var a;
// console.log(a);
// a = 10;  //output 10
// //2
// console.log(b);
// let b = 20; //refrence error

// //3
// console.log(c);
// const c = 30; //refrence error

// //4

// greet();
// function greet() {
//     console.log("Hello");
// }

// q no 7


// wrong one
// function login() {

//     console.log(username);
    
//     if (username === "admin") {
//         console.log("Login Successful");
//     } else {
//         console.log("Invalid User");
//     }
//     var username = "admin";

// }

// login();

// correct one 
// function login() {

//     var username = "admin";
//     console.log(username);

//     if (username === "admin") {
//         console.log("Login Successful");
//     } else {
//         console.log("Invalid User");
//     }

// }

// login();


// q no 8

// function generateEmail(type, name, orderId) {

//     let message = "";

//     if (type === "welcome") {

//         message = `
//         Hello ${name},

//         Welcome to our website.
//         We are happy to have you.

//         Thank You
//         `;

//     } else if (type === "order") {

//         message = `
//         Hello ${name},

//         Your order with ID ${orderId}
//         has been confirmed successfully.

//         Thank You
//         `;
//     }

//     return message;
// }

// console.log(generateEmail("welcome", "Muhammad Daniyal"));
// console.log(generateEmail("order", "Muhammad Daniyal", 12345));
// q no 9

// let arr = [];

// for (let i = 0; i < 10000; i++) {

//     arr[arr.length] = `
//         <div>
//             <h1>User ${i}</h1>
//         </div>
//     `;
// }

// let finalResult = arr.join("");

// console.log(finalResult);