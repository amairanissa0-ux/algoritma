const prompt = require('prompt-sync')();

let berat = Number(prompt("Berat badan (kg): "));
let tinggi = Number(prompt("Tinggi badan (cm): "));

let ideal = (tinggi - 100) * 0.9;

if (Math.abs(berat - ideal) <= 2) {
    console.log("Ideal");
}
else {
    console.log("Tidak ideal");
}