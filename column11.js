const prompt = require("prompt-sync")();

let jam = Number(prompt("Masukkan jumlah jam kerja: "));

let gaji;

if (jam <= 48) {
    gaji = jam * 2000;
}
else {
    let lembur = jam - 48;

    gaji = (48 * 2000) + (lembur * 3000);
}

console.log("Upah mingguannya = Rp" + gaji);