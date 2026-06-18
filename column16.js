const prompt = require('prompt-sync')();

let nilai= Number(prompt("Masukan Nilai Mahasiswa: "));

if (nilai < 0 || nilai > 100) {
    console.log("Nilai tidak valid");
}
else if (nilai >= 80) {
    console.log("Grade A");
}
else if (nilai >= 70) {
    console.log("Grade B");
}
else if (nilai >= 55) {
    console.log("Grade C");
}
else if (nilai >= 40) {
    console.log("Grade D");
}
else {
    console.log("Grade E");
}