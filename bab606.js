const prompt = require('prompt-sync')();

let belanja = Number(prompt("Total belanja: "));

let hasil = belanja - (belanja % 25);

console.log("Hasil pembulatan = Rp" + hasil);