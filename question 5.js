let n = parseInt(prompt("enter n"));
let seed = parseInt(prompt("enter seed"));

let m = 0;
let totalsum = 0;
let skipvalue = seed + 2;

while (totalsum < n) {
    m = m + 1;
    if (m % skipvalue != 0) {
        totalsum = totalsum + m;
    }
}

alert(m + " " + totalsum);