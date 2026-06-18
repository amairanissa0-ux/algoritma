const prompt = require("prompt-sync")();

let meter = Number(prompt("Masukkan meter: "));

let inch = meter * 1000 / 25.4;
let kaki = meter / 0.3048;
let yard = meter / 0.9144;

console.log("Inch:", inch);
console.log("Kaki:", kaki);
console.log("Yard:", yard);