//  Question No 1

// var cityName = prompt("Enter your city");

// if(cityName === "karachi"){
//     console.log("Welcome to city of lights");
// }

// Question No 2

// var gender = prompt("Enter your Gender");

// if(gender === "male"){
//     console.log("Good Moring Sir.");
// }else{
//     console.log("Good Moring Ma'am.");
// }

// Question No 3

// var trafficColor = prompt("Enter traffic color");

// if(trafficColor === "red"){
//     console.log("Must Stop");
// }else if(trafficColor === "yellow"){
//     console.log("Ready to move");
// }else{
//     console.log("Move now");
// }

// Question No 4

// var carFuel = Number(prompt("Enter remaining carfuel (in liters)"));

// if(carFuel <= 0.25){
//     console.log("please refill the fuel in your car");    
// }

// Question No 5

// var a = 4;                                                  //a                       

// if(++a === 5){
//     console.log("give condition for variable a is true");   
// }

// var b = 82;                                                   //b

// if(b++ === 5){
//     console.log("give condition for variable b is true");   
// }

// var c = 12;                                                   //c

// if(c++ === 13){
//     console.log("condition 1 is true");   
// }
// if(c === 13){
//     console.log("condition 2 is true");   
// }
// if(++c < 14){
//     console.log("condition 3 is true");   
// }
// if(c === 14){
//     console.log("condition 4 is true");   
// }


// var materialCost = 20000;                          //d
// var laborCost = 2000;
// var totalCost = materialCost + laborCost;

// if(totalCost === laborCost + materialCost){
//    alert("The cost equals");
// }

// if(true){                                             //e
//     alert("True");
// }
// if(false){
//     alert("False");
// }

// if("car" < "cat"){                                    //f
//     alert("car is smaller than cat");
// }

// Question No 6


// var subject1 = prompt("Enter marks for Subject 1:");
// var subject2 = prompt("Enter marks for Subject 2:");
// var subject3 = prompt("Enter marks for Subject 3:");

// var totalMarks = prompt("Enter total marks:");

// var obtainedMarks = (subject1 * 1) + (subject2 * 1) + (subject3 * 1);

// var percentage = (obtainedMarks / (totalMarks * 1)) * 100;

// var grade, remarks;

// if (percentage >= 80) {
//     grade = "A-one";
//     remarks = "Excellent";
// } else if (percentage >= 70) {
//     grade = "A";
//     remarks = "Good";
// } else if (percentage >= 60) {
//     grade = "B";
//     remarks = "You need to improve";
// } else {
//     grade = "Fail";
//     remarks = "Sorry";
// }

// document.write("<h2>Marks Sheet</h2>");
// document.write("Total marks : " + totalMarks + "<br>");
// document.write("Marks obtained : " + obtainedMarks + "<br>");
// document.write("Percentage : " + percentage  + "%<br>");
// document.write("Grade : " + grade + "<br>");
// document.write("Remarks : " + remarks + "<br>");

// Question No 7

// var secretNumber = 7;

// var guess = prompt("Guess the secret number (1 to 10):");

// if (guess === secretNumber) {
//     console.log("Bingo! Correct answer");
// } else if (guess + 1 === secretNumber) {
//     console.log("Close enough to the correct answer");
// } else {
//     console.log("Wrong guess, try again!");
// }

// Question No 8

// var number = prompt("Enter a number");

// if(number % 3 === 0){
//     console.log("The number is divisible by 3");   
// }else{
//     console.log("The number is NOT divisible by 3");
// }

// Question No 9

// var number = prompt("Enter a number");

// if(number % 2 === 0){
//     console.log("The number is even");
// }else{
//     console.log("the number is odd");
// }

// Question No 10

// var temperature = prompt("What is the temperature");

// if(temperature >= 40){
//     console.log("It is too hot outside");
// }else if(temperature >= 30 ){
//     console.log("The Weather today is Normal ");   
// }else if(temperature >= 20){
//     console.log("Today's weather is cool");
// }else{
//     console.log("OMG! Today's weather is so Cool");
// }

// Question No 11

// var firstNumber = Number(prompt("Enter first number:"));
// var secondNumber = Number(prompt("Enter second number:"));
// var operater = prompt("Enter operation (+, -, *, /, %):")

// var result;

// if(operater === "+"){
//    result = firstNumber +  secondNumber
// }else if(operater === "-"){
//     result = firstNumber - secondNumber
// }else if(operater === "*"){
//     result = firstNumber * secondNumber
// }else if(operater === "/"){
//    result = firstNumber / secondNumber
// }else if(operater === "%"){
//    result = firstNumber % secondNumber
// }else{
//     result = "Invalid operation!";
// }

// console.log(result);