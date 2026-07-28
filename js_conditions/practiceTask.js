// !=  Not Equal (Loose Comparison)
// !== Strict Not Equal (Strict Comparison)

// Take two variables price1 and price2, and compare them using all comparison operators (==, ===, !=, !==, >, <, >=, <=), printing each result with console.log.

let price1 = 480;
let price2 = 720;

if(price1 == price2){
    console.log('Both prices are same');
}
if(price1 === price2){
    console.log('Both prices are strickly same');
}
if(price1 != price2){
    console.log('Both prices are not same');
}
if(price1 !== price2){
    console.log('Satement true');
}
if(price1 > price2){
    console.log('Price1 is bigger than price2');
}
if(price1 < price2){
    console.log('price2 is bigger than price1');
}
if(price1 >= price2){
    console.log('eto check korte partam na');
}
if(price1 <= price2){
    console.log('Ei takay sultan dines er kacchi khete parben');
}

// Guess the result of "5" == 5 and "5" === 5 first, then write code to verify your guess.

if("5" == 5){
    console.log('both are same');
}else if("5" === 5){
    console.log('eta kivabe somvob');
}

// Create a variable isRaining (true/false). If it is true, print "Take an umbrella".

const isRaining = true;
if(isRaining === true){
    console.log('Take an umbrella');
}

// Take a variable stock. If stock is 0, print "Out of stock" (use only if, no else).

let stock = 0;
if(stock === 0){
    console.log('Out of stock');
}

// Take a number variable and check whether it is positive or negative (using if-else).

let number = -12;
if(number > 0){
    console.log('Positive number');
} else{
    console.log('Negative number');
}

// Take a year variable and check whether it is a leap year (hint: year % 4 === 0).

let year = 2016;
if(year % 4 === 0){
    console.log('leap year');
}else{
    console.log('not leap year');
}

// Take a speed variable. If speed is greater than 80, print "Overspeeding", otherwise print "Normal speed".

let speed = 85;
if(speed > 80){
    console.log('Over speed, 10 years jail');
}else{
    console.log('Normal speed, good citizen');
}

// Using age and hasTicket, print "Entry allowed" if age is above 18 AND the person has a ticket (use &&).

let age = 20;
const hasTicket = true;
if(age >= 18 && hasTicket){
    console.log('Entry allowed');
}else{
    console.log('go home kid');
}

// Using isWeekend and isHoliday, print "No work today" if either one is true (use ||).

let isWeekend = false;
let isHoliday = true;
if(isHoliday || isWeekend){
    console.log('Yeah! No work today');
}

// Build a simple login system — print "Login successful" only if both username and password are correct.

let username = "Joseph";
let password = "23russia";
if(username === "Joseph" && password === "23russia"){
    console.log('Login successful');
}

// Build a grading system using a marks variable (A+, A, B, C, F) — it must have at least 5 condition branches.

let marks = 57;

if(marks >= 80){
    console.log("A+");
}else if(marks >= 70){
    console.log("A");
}else if(marks >= 65){
    console.log("B");
}else if(marks >= 55){
    console.log("C");
}else{
    console.log("F");
}

// Using a bmi variable, determine the category — Underweight, Normal, Overweight, Obese (use if-else if).

let weight = 65;
let height = 1.73;
let bmi = weight / (height * height);

if(bmi <= 18.5){
    console.log('Underweight');
}else if(bmi <= 24.9){
    console.log("Normal weight");
}else if(bmi <= 29.9){
    console.log('Overweight');
}else{
    console.log('Obese');
}

// Using a month number (1-12), determine which season that month falls in (Winter, Summer, Monsoon, etc.).

const month = 7;

if(month <= 8 && month >= 5){
    console.log('Monsoon');
}
else if(month <= 4 && month >= 1){
    console.log('Winter');
}
else if(month <= 12 && month >= 9){
    console.log('Summer');
}

// Using age and hasID, use nested if-else to check whether someone is eligible to vote.

let age1 = 22;
const hasID = false;

if(age1 >= 18 && hasID){
    console.log('eligible for vote');
}else{
    console.log('not eligible for vote');
}

// Using isLoggedIn and isAdmin, build a nested condition — if logged in and admin, print "Admin Dashboard"; if logged in but not admin, print "User Dashboard"; if not logged in, print "Please Login".

const isLoggedIn = true;
const isAdmin = false;

if(isLoggedIn){
    if(isAdmin){
        console.log("Admin Dashboard");
    }else{
        console.log("User Dashboard");
    }
}else{
    console.log("Please login");
}

// Determine whether a number is even or odd using the ternary operator.

let int = 77;
int % 2 === 0? console.log("Even") : console.log("Odd");