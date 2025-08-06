//! 1. factorial of a number
// function findFacto(n)
// {
//     let result = 1;
//     for(let i =1 ; i<=n ; i++)
//     {
//         result =  result*i;
//     }
//     return result;
// }
// console.log(findFacto(5));
//? using recurrsion
// function findFactorial(n)
// {
//     if (n === 1) return 1;
//     return n*findFactorial(n-1)
// }
// console.log(findFactorial(5));

//! 2. print the tables of random integer

// function table(num) {
//   let temp = num;
//   for (let i = 1; i <= 10; i++) {
//     console.log(`${temp} * ${i} = ${temp * i}`);
//   }
// }
// table(5);

// 5 * 1 = 5
// 5 * 2 = 10
// 5 * 3 = 15
// 5 * 4 = 20
// 5 * 5 = 25
// 5 * 6 = 30
// 5 * 7 = 35
// 5 * 8 = 40
// 5 * 9 = 45
// 5 * 10 = 50

//! 3 reverse a num

// function reverseNum(num) {
//     let reversed = 0;
//     while(num > 0)
//     {
//         let lastGigit = num%10;
//         reversed = reversed *10 +lastGigit;
//         num = Math.floor(num/10);
//     }
//     return reversed
// }
// console.log(reverseNum(123));

//! 4 check a num is palindrom or not
//? metho -1
// function isPalindrome(num) {
//   let reversed = parseInt(num.toString().split("").reverse().join(""));
//   return num === reversed;
//   // if i give == it is false bcz of dataType ,
//   //  to solve this i'll add parseInt
// }
// console.log(isPalindrome(121));

//? metho -2
// function isNumPalindrome(num) {
//   let temp = num;
//   let reversed = 0;
//   while (num > 0) {
//     let rem = num % 10;
//     reversed = reversed * 10 + rem;
//     num = Math.floor(num / 10);
//   }
//   if(temp === reversed) return "Yes, It is Palindrome"
//   else return "No, It is not Palindrome";
// }
// console.log(isNumPalindrome(123));
// console.log(isNumPalindrome(121));

//! 5. 153 is an Armstrong number.
// function armStrongNum(num) {
//   let temp = num;
//   let sum = 0;
//   while (num !== 0) {
//     let rem = num % 10; // 3
//     let cal = Math.pow(rem,  3);
//     sum = sum  + cal; // or sum += cal
//     num = Math.floor(num / 10); // removing last didgits
//   }
//   if (sum === temp) {
//     return "Yes ,It is a Armstrong num"
//   }
//   return "No ,not a Armstrong num";
// }
// console.log(armStrongNum(153));
// console.log(armStrongNum(121));

// !💥 6. Strong Number 
//! Sum of factorial of digits equals the number.
//! e.g. 145 → 1! + 4! + 5! = 1 + 24 + 120 = 145 ✅ 
// function findFactorial(n) // helper function
// {
//   let factorial = 1;
//   if (n === 0) return 0;
//   if (n === 1) return 1;
//   return n * findFactorial(n - 1);
// }
// function strongNum(num) {
//   let originalNum = num;
//   let facto = 0;
//   while (num !== 0) {
//     let rem = num % 10; // 5;
//     facto = facto + findFactorial(rem);
//     console.log(facto);
//     num = Math.floor(num / 10); // remove last gigit
//   }
//   if (facto === originalNum) {
//     return "Yes, a Strong Num";
//   }
//   return "Not a Strong Num";
// }

// console.log(strongNum(145));

//? using callback function
// function factorial(num)
// {
//     if(num === 0) return 1;
//     return num * factorial(num-1)
// }
// function isArmStrong(num , cb)
// {   let temp = num
//     let sum = 0;
//     while(num > 0)
//     {
//         let lastDigit = num%10
//        let cal = cb(lastDigit)
//        sum += cal;
//        num = Math.floor(num/10)
//     }
// return sum
// }
// console.log(isArmStrong(145 , factorial))
// !💫 7. Perfect Number
// Sum of all divisors (completly divisible by a number without remainder) equals the number.
// e.g. 28 → 1 + 2 + 4 + 7 + 14 = 28 ✅

// function perfectNum(num) {
//   let result = 0;
//   for (let i = 0; i < num; i++) {
//     if (num % i === 0) result += i;
//   }
//   if (result === num) return "Yes, Perfect Num";
//   return "No, Not a Perfect Num";
// }
// console.log(perfectNum(28));
// console.log(perfectNum(7));
// !💫 8. Prime Number  0/p 2, 3, 5, 7, 11, 13, 17, 19
// function isPrimeNum(num)
// {
//     if(num < 2) return false;
//     for (let i = 2; i < num; i++) {
//         if (num % i === 0) {
//             return false;
//         }
//     }
//    return true;
// }
// console.log(isPrimeNum(2)); // t
// console.log(isPrimeNum(0)); //false
// console.log(isPrimeNum(7)); true
//! range
// function primeRange(start, end) {
//     let primes = [];

//     for (let num = start; num <= end; num++) {
//         if (num < 2) continue;
//         let isPrime = true;
//         for (let i = 2; i * i <= num; i++) {
//             if (num % i === 0) {
//                 isPrime = false;
//                 break;
//             }
//         }
//         if (isPrime) primes.push(num);
//     }

//     return primes;
// }

// console.log(primeRange(1, 20));
// console.log(primeRange(1, 20));
//! 9.  Fibinnocii series  using call back
function fibinooci(num) {
  if (num === 0) return 0;
   if (num === 1) return 1;
  return fibinooci(num - 1) + fibinooci(num - 2);
}

for (let i = 0; i < 10; i++) {
    console.log(fibinooci(i));
    
}
console.log(fibinooci(10));

//! Find the largest digit in a number
function checkMate(num) {
    let count =0
    while(num > 0)
    {
            let rem= num %10
            count++
            num = Math.floor(num /10)
    }
    return count;
}
console.log(checkMate(212304));

//!Check if a number is a perfect number
function IsPerfectNum(num) {
  let sum = 0;
  for (let i = 0; i < num; i++) {
    if (num % i === 0) sum = sum + i;
  }
  return sum === num;
}
console.log(IsPerfectNum(27));

//!Find the largest digit in a number

function findLargest(num) {
    let string = num.toString().split("")
return Math.max(...string);
}
console.log(findLargest(12847));

function findLargest(num) {

    let arr = num.toString().split("");
    let max = arr[0]
    for (let num of arr) {
        if(max > num)
        {
            max = num
        } 
    }
  return max;
}
console.log(findLargest(12847));

//! Check if a number is a strong number
function findFactorial(num) {
  if (num === 0) return 1;
  else return num * findFactorial(num - 1);
}
function isStrong(num) {
    let temp =num
    let factorial =  0
    while(num > 0)
    {
        let rem = num%10;
        factorial= factorial + findFactorial(rem)
        num = Math.floor(num /10)
        
    }
  return factorial===temp;
}
console.log(isStrong(145));
console.log(isStrong(143));

//! Check if a number is a Harshad (Niven) number
function isNivenNumber(num) {
  let sum = 0;
  while (num > 0) {
    let rem = num % 10;
    sum = sum + rem;
    num = Math.floor(num / 10);
  }
  return num % sum ===0 
}
console.log(isNivenNumber(18));
//! find prime number
function findPrime(num) {
  if (num < 2) return false;
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
function findRange(start, end) {
  let arr = [];
  for (let i = start; i < end; i++) {
    if (findSquare(i) === true) {
      arr.push(i);
    }
  }
  return arr
}
console.log(findRange(0, 20));
