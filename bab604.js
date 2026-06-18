const prompt = require('prompt-sync')();

let a = Number(prompt("Sisi a"));
let b = Number(prompt("Sisi b"));
let c = Number(prompt("Sisi c"));

if (a*a + b*b == c*c) {
    console.log("Segitiga siku-siku");
}
else if (a*a + b*b > c*c) {
    console.log("Segitiga lancip");
}
else {
    console.log("Segitiga tumpul");
}