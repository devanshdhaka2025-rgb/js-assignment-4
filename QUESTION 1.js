let l = parseInt(prompt("enter l"));
let r = parseInt(prompt("enter r"));
let k = parseInt(prompt("enter k"));

let count = 0;

for (let x = l; x <= r; x++) {

    if (x % k == 0) {

        let str = x.toString();
        let zero = false;

        for (let i = 0; i < str.length; i++) {
            if (str[i] == '0') {
                zero = true;
            }
        }

        if (zero == false) {

            let sum = 0;

            for (let i = 0; i < str.length; i++) {
                sum = sum + parseInt(str[i]);
            }

            let prime = true;

            if (sum < 2) {
                prime = false;
            } else {
                for (let i = 2; i < sum; i++) {
                    if (sum % i == 0) {
                        prime = false;
                    }
                }
            }

            if (prime == true) {
                count = count + 1;
            }
        }
    }
}

alert(count);