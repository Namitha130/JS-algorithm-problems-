//! 1. find the no. of vowels and consonents count in string
// function findVowels(str) {
//     const newStr = new Set(str);

//     let vowelList = "aeiouAEIOU";
//     let vCount = 0;
//     let cCount = 0;
//     for(let char of newStr)
//     {
//        if(vowelList.includes(char))
//        {
//         vCount = vCount + 1;
//        }
//        else if (char !== " ")
//        {
//         cCount = cCount + 1;
//        }
//        else  char;

//     }
//     return  {vCount, cCount}
// }
// console.log(findVowels("My name is namitha"))

//!2 Check if string only contains digits
//! (or) Check if a string contains only digits
//? if NaN -- a345s -- bcz it contain both char and num
//? if not NaN -- 12345 -- bcz it contain only num
// function isOnlyDigits(str)
// {   
//     let check = Number(str) // converting str to Number
//     return !isNaN(check) //checking wheather check value is NaN or not

// }
// console.log(isOnlyDigits("a345s"));
// console.log(isOnlyDigits("12345"));
// console.log(isOnlyDigits("986r"));
// console.log(isOnlyDigits("A2@6"));
// !3. Remove all punctuation
// function removePunctuation(str) {
//     return str.replace(/[^\w\s]|_/g , '');
//   }
// console.log(removePunctuation("Hello, world! How's i_t going?"));

// \w matches any word character (letters, digits, underscore).
// \s matches any whitespace.
// ^ inside [] negates the set.
// |_ removes underscore too (optional).

//!4. transform str to lower case except first charAt

// function firstUpperchart(str)
// {
//     let result =  str.trim() // remove extra spaces
//   return result.charAt(0).toUpperCase() + result.slice(1).toLowerCase();
// }
// console.log(firstUpperchart("  Namitha , Giving Virtual Interview In her Room "));
// !5. swap case of each character in a string

// function swapCase(str) {
//   let result = "";
//   for (let char of str) {
//     if (char === char.toLowerCase()) {
//       result += char.toUpperCase();
//     } else result += char.toLowerCase();
//   }
//   return result;
// }
// console.log(swapCase("Namitha123"));

//! 6. Find first non-repeating character
// function firstNonRepeatingChar(str) {
//     let arr  = [] ;
//     for (let char of str) {
//       if (str.indexOf(char) === str.lastIndexOf(char))
//         arr.push(char);
//     }
//     return arr[1];
//   }
//   console.log(firstNonRepeatingChar("swiss")); // w
//! 6. Find second non-repeating character
// function findSecond(str) {
//     let count = 0;
//     for (let char of str) {
//       if (str.indexOf(char) === str.lastIndexOf(char)) {
//         count = count + 1;
//         if (count === 2) {
//           return char;
//         }
//       }
//     }
//     return null;
//   }
//   console.log(findSecond("swiss")); // i
//! 7. Find first repeating character
//! 12. prashanth --find the first duplicate char in a str
// function firstRepeatinChar(str)
// {
//     let arr  = [] ;
//     for (let char of str) {
//       if (str.indexOf(char) !== str.lastIndexOf(char))
//         return char;
//     }
//     return null;
//   }
//   console.log(firstRepeatinChar("swiss"))
// ?  other solution
// function firstDuplicateChar(str) {
//   let seen = new Set();
//   for (let char of str) {
//     if (seen.has(char)) {
//       return char;
//     } else seen.add(char);
//   }
//   return "No , duplicates";
// }
// console.log(firstDuplicateChar("prashanth"));
//! 8  Extract a substring between two characters

// function extractSubstring(str, startChar, endChar) {
//     let start = str.indexOf(startChar) , end = str.indexOf(endChar) ;
//     return str.slice(start+1, end)
// }
// console.log(extractSubstring("hello [world]", "[", "]"));

//! 9. reverse a string
//     //? method 1
// function reverseStr(str) {
//   var result = "";
//   for (let i = str.length-1; i >= 0; i--) {
//     result += str[i];
//   }
//   return result;

// }
// console.log(reverseStr("namitha"));

//? method 2
//  function reverseStr(str) {
//  let result =  str.split("").reverse().join("");
//  return result;}
//  console.log(reverseStr("namitha"));

//! 10. find the string is Palindrome or not?

// function palindrome(str) {
//     let reversed = ""
//     for (let i = str.length-1; i >= 0; i--) {
//        reversed +=str[i];
//     }
//     if (str !== reversed) {
//         return "No, Not a palindrom"
//     }
//     return "Yes, It is a palindrome"
// }
// console.log(palindrome("radar"));
// console.log(palindrome("nayana"));
// console.log(reverseStr("level"));
// console.log(reverseStr("razar"));
// console.log(reverseStr("madam"));

//! 11. find frequency of a string

// function frequencyOfChar(str) {
//   let obj = {};
//   for (let char of str) {
//     if (char in obj) {
//       obj[char] = obj[char] + 1;
//     } else if (char === " ") {
//       continue;
//     } else obj[char] = 1;
//   }
//   return obj;
// }
// console.log(frequencyOfChar("My name is Namitha TP"));

//! 13. prashanth --find the second duplicate char in a str
// function secondDuplicateChar(str) {
//     let seen = new Set();
//     let duplicateCount = 0;
//     for (let char of str) {
//       if (seen.has(char)) {
//         duplicateCount++;
//         if (duplicateCount === 2) {
//           return char;
//         }
//       } else {
//         seen.add(char);
//       }
//     }
//     return "No duplicates";
//   }
//   console.log(secondDuplicateChar("prashanth"));

//! 14. find all permutation of given string

//! 15. check if two string are rotation of each other (or)
// function isrotational(str1 , str2)
// {   
//      if(str1.length !== str2.length ) return false
//      let check = str1+str1
//      return check.includes(str2)
// }
// console.log(isrotational("abcd" , "dabc")) // true
// console.log(is2Rotated("listen", "silent")); 

//! 16. find the min number of steps to convert one string to another

// ! 17. create a new string by removing all occurrences of a given char
// function removeOccurence(str, removeChar) {
//     let result = str.split(removeChar)
//     return result;
// }
// console.log(removeOccurence("banana", "a"));

//! 18. determine if a string is valid number(integer/float)
// ? method - 1
// function isValidNumber(str)
//   return !isNaN(str);
// }
// console.log(isValidNumber("123"));
// console.log(isValidNumber(" led "));
// ? method -2
// function isValidNumber(str) {
//     let num = Number(str);
//     return !isNaN(num);
//   }
//   console.log(isValidNumber("123"));   // true
//   console.log(isValidNumber("12.3"));  // true
//   console.log(isValidNumber("abc"));   // false

//! 19. check if a string is isogram(no repeated char)
// function isIsogram(str) {
//     let noDups = new Set(str)
//     if (str.length === noDups.size) {
//         return "No, repeated char ";
//     }
//     return "Yes,  repeated char";
// }
// console.log(isIsogram("Pragram"));
// console.log(isIsogram("Kavyi"));

//! 20. implement a method to compare two string for equality without using.equals()
// function is2StringsEqual(str1, str2) {
//   if (str1.length !== str2.length) false;
//   for (let i = 0; i < str1.length; i++) {
//     if (str1[i] === str2[i]) {
//       return true;
//     }
//   }
//   return false;
// }
// console.log(is2StringsEqual("hello", "hello"));

//! 21. rotate a string to the left by a given number

//! 22. replace all instance of a substring with another substring

//! 23. merge two string alternately
// function merge2Str(str1, str2) {
//   let result = "";
//   let i = 0;
//   while (str1.length > i || str1.length > i) {
//     result += str1[i];
//     result += str2[i];
//     i++;
//   }
//   return result;
// }
// console.log(merge2Str("Nikhil", "Namitha"));
//! 24. Capitalize the first letter of each word in a sentence
// function capitalizeWords(str)
// {
//     let arr = str.split(" ")
//     let result = []
//     for(let word of arr)
//     {
//         result.push(word.charAt(0).toUpperCase() + word.slice(1))
//     }
//     return result.join(" ");
// }
// console.log(capitalizeWords("my name is namitha t p"))

//! 25. Find the longest word in a sentence
function findLongestWord(str)
{
    let longestWord = "";
    let arr = str.split(" ")
   for(let word of arr)
   {
       if(word.length > longestWord.length)
       {
           longestWord = word
       }
   }
    return longestWord;
}
console.log(findLongestWord("Frontend development is both challenging and rewarding"))

//! 24. check if a 2 string are anagram(no repeated char)
function isAnagram(str1, str2) {
  let word1 = str1.replace(/\s/g, ""); // remove white place
  let word2 = str2.replace(/\s/g, "");
  if (word1.length !== word2.length) return false;

  let s1 = word1.split("").sort().join("");
  let s2 = word2.split("").sort().join("");

  return s1 === s2; // Always returns true or false
}
console.log(isAnagram("signature", "atruesign")); // true
console.log(isAnagram("namitha", "nikitha")); // false

//? function isAnagarm(str1, str2)
{   
    let word1 = str1.toLowerCase().split("").sort().join("");
    let word2 = str2.toLowerCase().split("").sort().join("");

  return word1 === word2;

}
console.log(isAnagarm("Army" , "Mary"))
//! 25. Count the number of words in a string
// function countWords(str)
// {    
//     let check =  str.split(" ")
//     let result = []
//     for(let word of check)
//     {   
//         if(word.length > 3)
//         {
//             result.push(word)
//         }
//     }
//     return result.length;
// }
// console.log(countWords("The original word or phrase is known as the subject of the anagram. Any /  word or phrase that exactly reproduces the letters in another order is an anagram. Someone who creates anagrams may be called an anagrammatist, and the goal of a serious or skilled anagrammatist is to produce anagrams that reflect or comment on their subject."))

//! 26.Replace all spaces in a string with a specific character
// function replaceSpace(str, char)
// {    
//     return str.replace(/\s/g , char)
// }
// console.log(replaceSpace("my name is namitha" , "--"))
//! 27. Find all substrings of a string
// function findAllSubString(str)
// {   
//    let subStrings = [];
//    for(let start = 0 ; start < str.length; start++)
//    {
//        for(let end = start ; end < str.length; end++)
//        {
//            subStrings.push(str.slice(start, end+1));
//        }
//    }
//    return subStrings;
// }
// console.log(findAllSubString("abc"));
//! return str each word starts with uppercase
function test(str)
    {
        let result = []
     let newStr = str.toUpperCase().split(" ")
    
    for(let word of newStr)
    {   
          result.push(word.charAt(0)+word.slice(1).toLowerCase())
    }
     return result.join(" ")   
}
console.log(test("Namitha tp works at mnc company"))