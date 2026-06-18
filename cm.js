const prompt = require("prompt-sync")();

let cm = Number(prompt("Masukkan jarak cm: "));

let km = Math.floor(cm / 100000);
cm %= 100000;
let meter = Math.floor(cm / 100);
cm %= 100;

console.log(km,"km", meter,"m", cm,"cm");