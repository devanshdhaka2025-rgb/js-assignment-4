let n = parseInt(prompt("enter n"));
let k = parseInt(prompt("enter k"));
let answer = -1;

for (let x = 0; x <= 100000; x = x + 1) {
    let num = n + x;
    let s = num.toString();
    let reverses = "";
    for (let i = s.length - 1; i >= 0; i = i - 1) {
        reverses = reverses + s[i];
    }

    if (num % k == 0 && s == reverses) {
        answer = x;
        break;
    }
}
alert(answer);