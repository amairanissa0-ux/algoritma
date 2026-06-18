const prompt = require('prompt-sync')();

let tggl1= prompt("Masukan tanggal pertama (dd:mm:yy): ").split(":");
let tggl2= prompt("Masukan tanggal kedua (dd:mm:yy): ").split(":");

let hari1= Number(tggl1[0]) + Number(tggl1[1]*30) + Number(tggl1[2]*365);
let hari2= Number(tggl2[0]) + Number(tggl2[1]*30) + Number(tggl2[2]*365);

let jarak= Math.abs(hari1 - hari2);

let tahun= Math.floor(jarak/365);
jarak %= 365;

let bulan= Math.floor(jarak/30);
let hari = jarak % 30;

console.log(tahun, "tahun", bulan,"bulan", hari, "hari");