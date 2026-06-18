const prompt = require('prompt-sync')();

let jam = parseInt(prompt("Jam: "));
let menit = parseInt(prompt("Menit: "));
let detik = parseInt(prompt("Detik: "));

detik++;

if (detik === 60) {
    detik = 0;
    menit++;

    if (menit === 60) {
        menit = 0;
        jam++;

        if (jam === 24) {
            jam = 0;
        }
    }
}

console.log(
    jam.toString().padStart(2, "0") + ":" +
    menit.toString().padStart(2, "0") + ":" +
    detik.toString().padStart(2, "0")
);