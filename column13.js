const prompt = require("prompt-sync")();

let tahun = Number(prompt("Masukkan tahun: "));

if ((tahun % 4 == 0 && tahun % 100 != 0) || tahun % 400 == 0) {
    console.log("Tahun kabisat");
}
else {
    console.log("Bukan tahun kabisat");
}