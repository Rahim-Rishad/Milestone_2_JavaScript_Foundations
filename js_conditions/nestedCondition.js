/**
 * if (condition1) {

    if (condition2) {
        // Both condition1 and condition2 are true
    }

}
 */


const money = 800;

if(money > 500){
    console.log('mama tui to borolok, amare nasta kora');
    if (money > 1000){
        console.log('tui to tution er beton paisos');
        if( money > 5000){
            console.log('tui to amr apon vai');
        }
    }
}
else{
    console.log('amar kono borolok bondhu nai');
}

// ---------------------------------------------------

const age = 35;
const citizenOfBangladesh = true;
const followTheConstitution = false;

if(age >= 35){

    if(citizenOfBangladesh === true){

        if(followTheConstitution === true){
            console.log('You are eligible for President');
        }else{
            console.log('You are not eligible for President');
        }
    }
}

//-----------------------------------------------------------

let marks = 87;
let attendance = 45;

if(marks >= 80){

    if(attendance >= 75){
        console.log('Passed the exam');
    }else{
        console.log('Attendance is to low');
    }
}else{
    console.log("Marks is too low");
}

//------------------------------------------------------------

let username = 'Rubaiyat';
let password = '098776';

if(username === 'Rubaiyat'){

    if(password === '098776'){
        console.log('Login Successful');
    }else{
        console.log('Wrong Password or User name')
    }
}else{
    console.log('User not Found');
}