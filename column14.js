const prompt = require("prompt-sync")();

let angka = Number(prompt("Masukkan angka: "));

if (angka > 0) {
    console.log("Bilangan positif");
}
else if (angka < 0) {
    console.log("Bilangan negatif");
}
else {
    console.log("Bilangan nol");
}