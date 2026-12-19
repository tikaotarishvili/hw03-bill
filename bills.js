// bill.js - split the bill between friends
const billText = "87";
const friends = 4;
const wallet = 25;

const bill = Number(billText);
const leftover = bill % friends;
console.log(leftover);

const eachPays = (bill - leftover) / friends;
console.log(eachPays);

const isEven = friends % 2 === 0;
console.log(isEven);

const canPay = wallet >= eachPays && bill > 0;
console.log(canPay);

console.log(Number("ten"));
//გამოიტანა NaN რადგან სიტყვა რიცხვში არ გადადის
