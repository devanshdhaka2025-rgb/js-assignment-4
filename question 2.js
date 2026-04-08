let n = parseInt(prompt("enter n"));
let seed = parseInt(prompt("enter seed"));

let current = n;

for (let i = 0; i < 3; i++) {

    if (current % 2 == 0) {
        current = current / 2 + seed;
    } else {
        current = current * 3 - seed;
    }
}

let result = "no";

if (current >= 100 && current <= 999) {

    let mid = Math.floor(current / 10) % 10;

    if (mid == seed) {
        result = "yes";
    }
}

alert(result + ", " + current);