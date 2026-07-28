/**
 * binary --> two
 * ternary --> three
 * 
 * condition ? if true : false
 */

let age = 20;
age >= 18 ? console.log('eligible for vote') : console.log('not eligible for vote');

//-----------------------------------------------------------------------

let price = 500;
const isLeader = true;

if (isLeader){
    price = 0;
}
else{
    price = price + 100;
}
console.log('price is: ', price);

// same code in ternary - 

let total = 460;

total = isLeader? 0 : total + 100;
console.log(total);

//---------------------------------------------------------

let name = "Vladimir Putin";

name === "Ruhani"? "Welcome bodda" : 'Unknown user';
console.log(name);



