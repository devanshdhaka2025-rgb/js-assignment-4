js-assignment

question 1 – digit gatekeeper

in this question, i first took l, r and k using prompt. then i used a loop from l to r to check every number. for each number, i checked if it is divisible by k. after that i converted the number into string and checked if it contains 0 or not. if it has 0 then i skipped it. then i found the sum of digits and checked if the sum is prime by using a loop. if all conditions were satisfied then i increased the count. finally i printed the count using alert.

time complexity is o(n * d) where n is the range and d is number of digits. space complexity is o(1).


question 2 – roll-seed lock

in this question, i took n and seed as input. then i repeated the process 3 times using a loop. if the number was even i divided it by 2 and added seed, otherwise i multiplied it by 3 and subtracted seed. after 3 steps i checked if the number is between 100 and 999. then i found the middle digit and compared it with seed. if both were same i printed yes otherwise no along with the final number.

time complexity is o(1) because loop runs only 3 times. space complexity is o(1).


question 3 – mirror corridor

in this question, i took n and k as input. then i tried values of x from 0 to 100000 using a loop. for each x, i calculated n + x and checked if it is divisible by k. then i converted the number to string and reversed it to check if it is palindrome. the first value of x which satisfies both conditions is the answer. if no value is found then i printed -1.

time complexity is o(100000 * d). space complexity is o(1).


question 4 – fare calculator

in this question, i took base, distance, minuteslate and seed as input. then i calculated fare using the formula base + 7 * distance. if minuteslate was more than 15 i added 20. if distance was more than 10 i added 10 percent of fare. then if seed was odd i subtracted it otherwise i added it. after that i rounded the fare to nearest multiple of 5 using a loop. finally i printed the fare.

time complexity is o(1). space complexity is o(1).


question 5 – skipping numbers

in this question, i took n and seed as input. then i calculated skip as seed + 2. i started from m = 1 and kept adding numbers to sum only if they are not divisible by skip. i continued this until the sum became greater than or equal to n. finally i printed the value of m and the sum.

time complexity is o(m). space complexity is o(1).


question 6 – contest score judge

in this question, i took a, b and c as input. then i calculated score using the formula 3a + b - 2c. if the score became negative i made it 0. then if total number of questions attempted was more than 50 i subtracted 10 from score. after that i checked if score is greater than or equal to 60, if yes then pass otherwise fail. finally i printed the score and result.

time complexity is o(1). space complexity is o(1).