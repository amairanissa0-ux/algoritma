const prompt = require('prompt-sync')();

let total = Number(prompt("Total belanja: "));
let diskon = 0;

if (total > 100000) {
    diskon = total * 10 / 100;
}

let bayar = total - diskon;

console.log("Diskon = " + diskon);
console.log("Total bayar = " + bayar);