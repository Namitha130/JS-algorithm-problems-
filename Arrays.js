//! 1 empty an array or remove all the elemets
//  let arr = [1, 2, 3, 4, 5];
// let result = arr.splice(0,-1);
// console.log(result);

//! 2  Create a array and store only even values in one array
// let evenNums =  arr.filter((v, i) => v%2 ===0 )
// console.log(evenNums);

//! 3. Create new arrays saying EVEN or ODD and store both  in a single loop
//?  method 1 with using in-built (push method)
// function EvenOdd(arr) {
//   let even = [],
//     odd = [];
//   for (let i = 0, j = 0, k = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       even.push(arr[i]);
//     } else odd.push(arr[i]);
//   }
//   return { even, odd };

// }
// console.log(EvenOdd([1, 2, 3, 4, 5]));
//?  method 2 without using in-built (push method)
// function EvenOdd(arr) {
//   let even = [],
//     odd = [];
//   for (let i = 0, j = 0, k = 0; i < arr.length; i++) {
//     if (arr[i] % 2 === 0) {
//       even[j] = arr[i];
//       j++;
//     } else {
//         odd[k] = arr[i];
//         k++;
//     };
//   }
//   return { even, odd };
// }
// console.log(EvenOdd([1, 2, 3, 4, 5]));
// !4  print the even or odd when the element even odd respectively

// function evenOrOdd(arr) {
//     for (let i = 0; i < arr.length; i++) {
//       if (arr[i] % 2 === 0) {
//         arr[i] = "even";
//       }
//         else arr[i] = "odd";
//     }
//     return arr;
// }
// console.log(evenOrOdd([1,2,3,4,5,6]));
// o/p : [ 'odd', 'even', 'odd', 'even', 'odd', 'even' ]
//! 5. print the product of an array elements
// let arr = [2,4]
// let product = arr.reduce((acc,v) => {return acc*v}, 1  )
// console.log(product);

//! 5. create a new array to remove empty elements using methods
// function removeEmptyElemts(arr) {
//   let result = arr.filter((v, i) => {
//     return v !== undefined;
//   });
//   return result;
// }
// console.log(removeEmptyElemts([1, 2, 4, , 5, , 6]));
//! 6 remove duplicates from an array
//? using Set object
// function removeDuplicates(arr)
// {
//     let result  =  [...new Set(arr)];
//     return result ;
// }
// console.log(removeDuplicates([0,0,1,1,1,2,4,1,2,1,3,4,4,2]));

//? without Set

// function removeDuplicates(arr) {
//   let result = [];
//   for (let num of arr) {
//     if (!result.includes(num)) {
//       result.push(num);
//     }
//   }
//   return result;
// }
// console.log(removeDuplicates([0, 0, 1, 1, 1, 2, 4, 1, 2, 1, 3, 4, 4, 2]));
//? without filter method

// let arr = [0, 0, 1, 1, 1, 2, 4, 1, 2, 1, 3, 4, 4, 2];
// let result = arr.filter((v, i) => {return arr.indexOf(v) === i})
// console.log(result);

//! 7 find the missing numers in an array
// function findMissingNum(arr) {
//   let result = [];
//   for (let i = arr[0]; i <= arr[arr.length - 1]; i++) {
//     if (!arr.includes(i)) {
//         result.push(i)
//     };
//   }
//   return result;
// }
// console.log(findMissingNum([0, 2, 6, 7, 13, 18]));

//! 8 sort the array in a asending order

// function bubbleSort(arr) {
//   for (let i = 0; i <= arr.length; i++) {
//     for (let j = i + 1; j <= arr.length; j++) {
//       if (arr[i] < arr[j]) {
//         let temp = arr[i];
//         arr[i] = arr[j];
//         arr[j] = temp;
//       }
//     }
//   }
//   return arr;
// }
// console.log(bubbleSort([1, 4, 2, 5, 10, 6, 3, 8, 9, 7]));

// function selectionSort(arr) {
//     for(let i = 0 ; i <arr.length ; i++)
//     {
//         let minNum = i;
//         for(let j = i+1 ; j <arr.length ; j++)
//         {
//             if(arr[j] < arr[minNum])
//             {
//                 minNum = j
//             }
//             //swalp
//             [arr[i] , arr[minNum]] = [arr[minNum] , arr[i]]
//         }
//     }
//   return arr;
// }
// console.log(selectionSort([64, 25, 12, 22, 11]));

//! 10 sort the array in a desending order

// function sortingArray(arr) {
//   for (let i = 0; i <= arr.length; i++) {
//     for (let j = i + 1; j <= arr.length; j++) {
//       if (arr[i] > arr[j]) {
//         let temp = arr[i];
//         arr[i] = arr[j];
//         arr[j] = temp;
//       }
//     }
//   }
//   return arr;
// }
// console.log(sortingArray([1, 4, 2, 5, 10, 6, 3, 8, 9, 7]));

//! 11 fibonocci series

// function findFibo(num) {
//   if (num === 0 ) return 0;
//   if (num === 1 ) return 1;

//   return findFibo(num-1) + findFibo(num-2)
// }
// const num = 10;
// for (let i = 0; i < num; i++) {
//   console.log(findFibo(i));;
//  }

// ! 12. Max num in an array without builin func

// function findMaxNum(arr) {
//   let maxNum = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] > maxNum) {
//       maxNum = arr[i];
//     }
//   }
//   return maxNum;
// }
// console.log(findMaxNum([0, 2, 3, 5, 89, 56, 100]));
// ? method -2

// let arr = [1, 42, 33, 55, 89, 56, 100];
// let output  =  arr.reduce( (max , crr) => {
//     if (crr < max) {
//         max = crr;
//     }
//     return max
// } , 0)
// console.log(output);

// ! 12. Min num in an array without builin func

// function findMinNum(arr) {
//   let maxNum = arr[0];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] < maxNum) {
//       maxNum = arr[i];
//     }
//   }
//   return maxNum;
// }
// console.log(findMinNum([-9, 0, 2, 3, 5, 89, 56, 100]));

//! arr = [3,4,5,4,5,6,6,7,7] o/p [3]

// function singleElementArr(arr) {
//   let result = [];
//   for(let ele of arr)
//   {
//     if (arr.indexOf(ele) === arr.lastIndexOf(ele) ) {
//       result.push(ele)
//     }
//   }
//    return result;
// }
// console.log(singleElementArr([3,4,5,4,5,6,6,7,7]) );

// ! i/p = [1, [2, 3] , [4,5] , 6] Flatting array
//!  o/p  = [1,2,3,4,5,6]

// function flattenArray(arr) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (Array.isArray(arr[i])) {
//       for (let j = 0; j < arr[i].length; j++) {
//         result.push(arr[i][j])
//       }
//     }
//     else result.push(arr[i])
//   }
//   return result;
// }
// console.log(flattenArray([1, [2, 3], [4, 5], 6]));

function flattenArray(arr) {
  let result = [];
  for (let num of arr) {
    if (Array.isArray(num)) {
      result = result.concat(flattenArray(num));
    } else result.push(num);
  }
  return result;
}
console.log(flattenArray([1, 2, [[3, [4]]], 5, 6, [[7, [8]]]]));

// ! 13. find the second largest number in the array without builin func
// ! Find the second-largest element in an array
// function secLargets(arr)
// {
//     let firstMax = arr[0];
//     let secondMax = arr[0];
//     for( let num of arr)
//     {
//         let current = num;
//         if(current >firstMax )
//         {
//             secondMax = firstMax;
//             firstMax = current;
//         }
//         else if (current > secondMax &&firstMax !== secondMax )
//         {
//             secondMax =current;
//         }
//     }
//     return secondMax
// }
// console.log(secLargets([1,2,22,4,69,34,62,25, 66]))

//! 14 given an array = [10, 20, 13, 40, 50];
//! replace the 13 by 30
// ? using in-built method-1
// var array = [10, 20, 13, 40, 50] ;
// array.splice(2, 1, 30);
// console.log(array);

// ? using in-built method-2 // in a single array
// function replaceElement(arr, nValue, index) {
//   for (let i = 0; i < arr.length; i++) {
//     if (i === index) {
//       arr[i] = nValue;
//     }
//   }
//   return arr;
// }
// console.log(replaceElement([10, 20, 13, 40, 50], 30, 2));
// ? using in-built method-2 // store it in a differnet array
// function replaceNum(arr, index, num) {
//   let result = [];
//   let j = 0;
//   for (let i = 0; i < arr.length; i++) {
//     if (i === index) {
//       result[i] = num;
//       j++;
//     } else {
//       result[i] = arr[j];
//       j++;
//     }
//   }
//   return result;
// }
// console.log(replaceNum([10, 20, 13, 40, 50], 2, 30));
//! 15 given an array = [10, 20, 40, 50];
//! insert  30 in 2 index position

// function insertElement(array, nValue, index) {
//   let result = [];
//   let j = 0;
//   for (let i = 0; i < array.length + 1; i++) {
//     if (i === index) result[i] = nValue;
//     else result[i] = array[j];
//     j++;
//   }
//   return result;
// }
// console.log(insertElement([10, 20, 40, 50], 30, 2));
//! 16 chuck the array
// function chunkArray(arr , size)
// {
//     let result = [];
//     let temp = [];
//     for(let i =0 ; i<arr.length ; i = i+ size)
//     {
//         result.push(arr.slice(i , i+size))
//     }
//     return result;

// }
// console.log(chunkArray([1,2,3,4,5,6,7] , 3))
//? without using inBuilt method
// function chunkArray(arr , size)
// {
//     let result = [];
//     let temp = [];
//     for(let i =0 ; i<arr.length ; i++)
//     {
//         temp.push(arr[i])
//         if(temp.length === size)
//         {
//             result.push(temp)
//             temp =[]
//         }
//     }
//      if(temp.length > 0)
//         {
//             result.push(temp)
//         }
//     return result;
// }
// console.log(chunkArray([1,2,3,4,5,6,7] , 3))

// !  mostFrequent in an array
// function mostFrequent(arr) {
//   let obj = {};
//       let MaxValue =null
//     let maxKey = null;
//     for(let num of arr)
//     {
//         if(num in obj)
//         {
//             obj[num] = obj[num] + 1
//         }
//         else  obj[num] = 1
//     }
//     for(let key in obj)
//     {
//         if(obj[key] >MaxValue)
//         {
//             MaxValue =obj[key]
//             maxKey = key;
//         }
//     }
//     return maxKey;
// }
// console.log(mostFrequent([5, 5, 6, 6, 6, 7, 5, 6]))
//! Merge two sorted arrays
// function mergeSortArr(arr1, arr2)
// {
//     let arr3 = [...arr1, ...arr2]
//     let result = [...new Set(arr3)]
//     return result.sort((a,b) => b-a);
// }
// console.log(mergeSortArr([1, 3, 15], [2, 4, 6]))

//! Check if two arrays are equal
// function secLargets(arr1 , arr2)
// {
//     if(arr1.length !==  arr2.length)     return false;
//     for(let i = 0 ; i< arr1.length; i++)
//     {
//         if(arr1[i] !== arr2[i]) return false
//     }
//     return true;
// }
// console.log(secLargets([1,2,4,5], [1,2,4,5])) // true
// console.log(secLargets([1,2,3,4], [1,2,4,5]))// false
//! Move all zeros to the end of the array
function moveZeroLast(arr) {
  let result = [];
  for (let num of arr) {
    if (num === 0) result.push(num);
    else result.unshift(num);
  }
  return result;
}
console.log(moveZeroLast([0, 1, 2, 0, 3, 4, 0, 5, 0, 0, 7, 8, 0]));
// ? method 2 twi pointer methods
function moveZeroEnd(arr) {
  let insertPosition = 0;
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] !== 0) {
      arr[insertPosition] = arr[i];
      insertPosition++;
    }
  }
  while (insertPosition < arr.length) {
    arr[insertPosition] = 0;
    insertPosition++;
  }
  return arr;
}
console.log(moveZeroEnd([0, 1, 0, 0, 2, 0, 3, 4, 6]));
// ! findSumTarget
// function findSumTarget(arr, target) {
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     for (let j = i + 1; j < arr.length; j++) {
//       if (arr[i] + arr[j] === target) {
//         result.push(`(${arr[i]} , ${arr[j]})`);
//       }
//     }
//   }
//   return result;
// }

// console.log(findSumTarget([0, 1, 2, 3, 4, 5], 5));
//! move all the zero values to the first position of the array
// function moveZeroFirst(arr) {
//   let idx = arr.length-1;
//   let result = [];
//   for (let i = 0; i < arr.length; i++) {
//     if (arr[i] !== 0) {
//       result[idx] = arr[i];
//       console.log(result);
//       idx--;
//     }

//   }
//   while (idx>= 0) {
//     result[idx] =0;
//     idx--;
//   }

//   return result;
// }
// console.log(moveZeroFirst([0, 1, 0, 0, 2, 0, 3, 4, 0])); // [0,0,0,0,0,1,2,3,4]

//!  two pointer
function fidTwoSum(arr, target) {
  let left = 0;
  let right = arr.length - 1;

  while (left < right) {
    let sum = arr[left] + arr[right];
    if (sum === target) {
      return [left, right];
    } else if (sum > target) right--;
    else left++;
  }
  return null;
}
console.log(fidTwoSum([1, 3, 5, 7, 10, 11, 13, 15], 15));
