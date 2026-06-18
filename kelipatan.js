const prompt = require("prompt-sync")();

let uang = Number(prompt("Masukkan uang: "));

let pecahan = [10000,5000,1000,100,50,25];

for(let i of pecahan){
    let jumlah = Math.floor(uang / i);
    uang %= i;

    console.log("Rp"+i+" =", jumlah, "buah");
}