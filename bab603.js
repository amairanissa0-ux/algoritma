const prompt = require('prompt-sync')();

let a = Number(prompt("Bilangan 1: "));
let b = Number(prompt("Bilangan 2: "));
let c = Number(prompt("Bilangan 3: "));

let temp;

if (a > b) {
    temp = a;
    a = b;
    b = temp;
}

if (a > c) {
    temp = a;
    a = c;
    c = temp;
}

if (b > c) {
    temp = b;
    b = c;
    c = temp;
}

console.log("Urutan:", a, b, c);