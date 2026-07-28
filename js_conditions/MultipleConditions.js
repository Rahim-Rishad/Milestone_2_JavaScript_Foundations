const salary = 24000;
const isBCS = false;
const hasCar = true;

if (salary > 50000 && isBCS === true){                      // && = and
    console.log("Suuuuuuuu Patro, Bibaher upozukto");
}else{
    console.log("Tor Kopale biya nai!!!!!");
}

if (salary > 50000 || isBCS === true){                      // || = OR
    console.log("Bolo baba kobuuuuul");
}else if(hasCar === true){
    console.log("Ze car ache oitay kore bari za");
}else{
    console.log("Vag tui halar put");
}

//------------------------------------------------------

const rules1 = 40000;
if((rules1 && isBCS) || hasCar){
    console.log("Your future is bright");
}else{
    console.log("Dure giya mor");
}

//---------------------------------------------------

const totalAmount = 5000;

if(totalAmount > 5000){
    const discount = 30;
    const discountAmount = totalAmount * (discount/100);
    const payment = totalAmount - discountAmount;
    console.log(payment);
}
else{
    const discount = 10;
    const discountAmount = totalAmount * (discount/100);
    const payment = totalAmount - discountAmount;
    console.log('please pay:', payment);
}

//-------------------------------------------------------

const age = 21;
if(age >= 18){
    console.log("Voter");
}
else{
    console.log("Next time kid");
}