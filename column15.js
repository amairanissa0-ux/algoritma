const prompt = require("prompt-sync")();

let nama = prompt("Nama karyawan: ");
let golongan = prompt("Golongan (A/B/C/D): ");
let jam = Number(prompt("Jumlah jam kerja: "));

let upah;

if (golongan == "A") {
    upah = 4000;
}
else if (golongan == "B") {
    upah = 5000;
}
else if (golongan == "C") {
    upah = 6000;
}
else if (golongan == "D") {
    upah = 7500;
}
else {
    console.log("Golongan tidak ada");
}

let gaji;

if (jam <= 48) {
    gaji = jam * upah;
}
else {
    let lembur = jam - 48;

    gaji = (48 * upah) + (lembur * 3000);
}

console.log("Nama:", nama);
console.log("Gaji mingguan: Rp" + gaji);