const isLoggedin = false;

if(isLoggedin){
    console.log('add your comment');
}else{
    console.log('please login');
}

//---------------------------------------------

const isMember = false;

if(!isMember){                            // ! means not.
    console.log('please fillup the form');
}

// number = 0 means false.
// !! যেকোনো value-কে Boolean (true বা false) এ convert করা

let satement = 'Long live Russia';
console.log(!!satement);     // Output = true.

//---------------------------------------------

console.log(!!0);          // false
console.log(!!"");         // false
console.log(!!null);       // false
console.log(!!undefined);  // false

//----------------------------------------------
let a = "";
let b = null;

console.log(typeof a);  // string
console.log(typeof b);  // object

let email = "";          // User এখনো email লেখেনি
let loggedInUser = null; // এখনো login করেনি
let searchText = "";     // Search box খালি
let selectedProduct = null; // Product এখনো select হয়নি

