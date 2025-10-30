// Chapter 10 to 14


// Answer 1

let user_city = prompt("Enter you city Name")
if (user_city == "karachi") {
    console.log("welcome to city of light");

}

// Answer 2

let user_gender = prompt("Enter Your Gender")
if (user_gender == "male") {
    console.log("Good Morning Sir");

} else if (user_gender == "female") {
    console.log("Good Morning Ma'am");

}

// Answer 3

let Signal = prompt("Enter Your Signal Color")
if (Signal == "red") {
    console.log("Must stop");
} else if (Signal == "yellow") {
    console.log("Ready To Move");
} else if (Signal == "green") {
    console.log("Move Now");
}

// Answer 4

let fuel = prompt("Enter Your Remaining Fuel ")
if (fuel <= 0.25) {
    console.log("Please Refill The Fuel In Your Car");
}

// Answer 5

// part1 

var a = 4;
if (++a === 5) {
    alert("given condition for variable a is true")
}

// part 2

var b = 82;
if (b++ === 83) {
    alert("given condition for variable b is true")
}

// part 3

var c = 12;
if (c++ === 13) {
    alert("condition 1 is true")
}
if (c === 13) {
    alert("condition 2 is true")
}
if (++c < 14) {
    alert("condition 3 is true")
}
if (c === 14) {
    alert("condition 4 is true")
}

// part 4

var materialcost = 20000;
var laborcost = 2000;
var totalcost = materialcost + laborcost;
if (totalcost === laborcost + materialcost) {
    alert("The cost equals")
}

// part 6

if (true) {
    alert("true")
}
if (false) {
    alert("false")
}

// part 7

if ("car" < "cat") {
    alert("car id smaller than cat")
}

// Answer 7

let usernum = prompt("Enter a number between 1 to 10")
let secret_number = 8;
if (usernum == secret_number) {
    console.log("Correct answer");

} else if (usernum == 1, 2, 3, 4, 5, 6, 7, 9, 10) {
    console.log("Close enough to the correct answer");

}

// Answer 8

let number = prompt("Enter a number")
if (number / 3) {
    console.log("If number is divisible by 3");
}

// Answer 9 

let z = prompt("Enter a number or even or odd")
if (z % 2 == 0) {
    console.log("Even number");
}
else {
    console.log("Odd number");
}

// Answer 10 

let T = prompt("Enter Current Temperature")
if (T > 40) {
    console.log("It is hot outside");

} else if (T > 30) {
    console.log("The weather today is normal");

} else if (T > 20) {
    console.log("Today's weather is cool");

} else if (T > 10) {
    console.log("OMG! Today's weather is so cool");

}

// Answer 11

let firstnum = 50;
let secondnum = 25;
operations = prompt("Enter a operation for (+,-,*,/ & %):")
if (operations == "+") {
    console.log("Addition", firstnum + secondnum);
} else if (operations == "-") {
    console.log("Subtraction", firstnum - secondnum);

} else if (operations == "*") {
    console.log("Multiplication", firstnum * secondnum);

} else if (operations == "/") {
    console.log("divide", firstnum / secondnum);

} else if (operations == "%") {
    console.log("reminder", firstnum % secondnum);

} else {
    console.log("invalid number");

}

// chapter 12 to 14

// Answer 1

// skip

// Answer 2

let first = 30;
second = 27;
if (first > second) {
    console.log("First is larger than second");
    
}else if (first < second){
    console.log("second is larger than first");
    
}else if (first == second) {
    console.log("both are equals");
    
}

// Answer 3

let chk_number = prompt("Enter a number");
if (chk_number == "0") {
    console.log(" The number is zero")
}
else if (chk_number > 0) {
    console.log("The number is positive")
}
else if (chk_number < 0) {
    console.log("The number is negative")
}
else {
    console.log("Invalid number")
}

// ANswer 4

let character = prompt("Enter a character");
if (character == "") {
    console.log("please enter a character");
}
else if (character == "A" || character == "a" || character == "E" || character == "e" || character == "I" || character == "i" || character == "O" || character == "o" || character == "U" || character == "u") {
    console.log("True");
}
else {
    console.log("False");
}

// Answer 5

let password = "UmarHAssan224";
userpassword = prompt("Enter your password")
if (userpassword == password) {
    console.log("Correct! The password you entered matches the original password ");
    
}else if (userpassword == "") {
    console.log("Please Enter Your Password");
    
}

else {
    console.log("Incorrect Password");
    
}

// Answer 6

var greeting;
var hour = 13;
if (hour < 18) {
    greeting = "Good Day";

}else {
    greeting = "Good Evening";
}

// Answer 7

let time = prompt("Enter Current time");
if (time == "  ") {
    console.log("invalid time");
}
else if (time >= 0 && time < 1200) {
    console.log("Good Morning");
}
else if (time >= 1200 && time < 1700) {
    console.log("Good Afternoon");
}
else if (time >= 1700 && time < 2100) {
    console.log("Good Evening ");
}
else if (time >= 2100 && time <= 2359) {
    console.log("Good Night");
}
else {
    console.log("Invalid time");
}

