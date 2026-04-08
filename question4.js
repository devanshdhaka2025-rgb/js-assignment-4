let base = parseInt(prompt("enter base"));
let distance = parseInt(prompt("enter distance"));
let late = parseInt(prompt("enter minutes late"));
let seed = parseInt(prompt("enter seed"));

let fare = base + (7 * distance);
if (late > 15) {
    fare = fare + 20;
}
if (distance > 10) {
    let extra = fare * 10;
    let finalextra = 0;
    while (extra >= 100) {
        extra = extra - 100;
        finalextra = finalextra + 1;
    }
    fare = fare + finalextra;
}
if (seed % 2 != 0) {
    fare = fare - seed;
} else {
    fare = fare + seed;
}
while (fare % 5 != 0) {
    fare = fare + 1;
}

alert(fare);