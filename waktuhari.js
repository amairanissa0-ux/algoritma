const prompt = require("prompt-sync")();

let hari = Number(prompt("Masukkan jumlah hari: "));

let tahun = Math.floor(hari / 365);
hari %= 365;

let bulan = Math.floor(hari / 30);
hari %= 30;

console.log(tahun, "tahun", bulan, "bulan", hari, "hari");