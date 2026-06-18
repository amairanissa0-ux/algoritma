const prompt = require("prompt-sync")();

let tinggi = Number(prompt("Masukkan tinggi badan cm: "));

let berat = tinggi - 100;
berat = berat - (10/100 * berat);

console.log("Berat ideal:", berat, "kg");