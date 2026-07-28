//main purpose of conditional statements in programming is To make decisions based on conditions.

/**
 * 1. bigger: greater than: >
 * 2. less: less than: <
 * 3. equal: ==, ===
 *
 * 4. greater than or equal: >=
 * 5. less than or equal : <=
 * 6. not equal: !=, !==
 *
 * 7. and : &&
 * 8. or : ||
 */

const a = 67;
const b = 98;

console.log(a > b);
console.log(a < b);
console.log(a === b);
console.log(a >= b);
console.log(a <= b);
console.log(a !== b);
console.log("----------------------");

/**
 * conditions
 * --------------
 * if(condition){
 * 
 * }else{
 * 
 * }
 */

if(true){
    console.log("Statement true");
}

if(5 > 6){
    console.log("Statement false");
}

const money = 500;
const price = 1000;
if(money > price){
    console.log("I will buy");
}

const age = 20;
if(age < 15){
    console.log("You can enter the party");
} else{
    console.log("Sorry! We can accept you");
}


const name = "Rubaiyat";
if(name === "Rishad"){
    console.log("You are the CR of 68 Batch");
} else{
    console.log("Kon hay vai?");
}

//-------------------------------
const marks = 57;
if(marks >= 80){
    console.log("A+");
}else if(marks >= 70){
    console.log("A");
}else if(marks >= 65){
    console.log("A-");
}else{
    console.log("Valo kore porashuna kor halar put!");
}

//-----------------------------------------------------

const potato = 20; //per kg
const apple = 230; // per kg
if(potato !== apple){
    total = potato + apple;
    console.log("Your Total bill", total);
}else{
    console.log("How much money you have?");
}

