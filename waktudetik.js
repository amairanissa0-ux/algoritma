const prompt = require("prompt-sync")();

let detik = Number(prompt("Masukkan detik: "));

let hari = Math.floor(detik / 86400);
detik %= 86400;

let jam = Math.floor(detik / 3600);
detik %= 3600;

let menit = Math.floor(detik / 60);
detik %= 60;

console.log(hari, "hari", jam, "jam", menit, "menit", detik, "detik");