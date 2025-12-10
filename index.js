//Q-1 Reverse an array without using .reverse()

// method-1
// function reverseArray(arr) {
//     const reversed = [];
//     for (let i = arr.length - 1; i >= 0; i--) {
//         reversed.push(arr[i]);
//     }
//     return reversed;
// }

// // Example usage:
// const originalArray = [1, 2, 3, 4, 5];
// const reversedArray = reverseArray(originalArray);
// console.log(reversedArray); // Output: [5, 4, 3, 2, 1]

//method-2

// function reversedArr(arr) {
//     let left = 0;
//     let right = arr.length - 1;

//     while (left < right) {
//         [arr[left], arr[right]] = [arr[right], arr[left]];
//         left++;
//         right--;
//     }
//     return arr
// }

// console.log(reversedArr([1, 2, 3, 4, 5,6]));

//Q-2 Find the maximum and minimum in an array

// Method-1
// function findMinMax(arr) {
//     const sortedArr = arr.sort((a, b) => a - b);
//     const minval = sortedArr[0]
//     console.log("min value =>", minval);
//     const maxVal = sortedArr[arr.length - 1]
//     console.log("max val =>" , maxVal)
// }

// findMinMax([2,5,1,55,33])

// method-2
// function findMinMax(arr) {
//     let minVal = arr[0];
//     let maxVal = arr[0];

//     for (let i = 0; i < arr.length; i++){
//         if (arr[i] > maxVal) maxVal = arr[i];
//         if (arr[i] < minVal) minVal = arr[i];
//     }
//     console.log("min Max value", [minVal , maxVal])
// };

// findMinMax([2, 5, 1, 55, 33]);

// Q-3 sorting without using sort method

// method-1
// function sortArr(arr) {
//     for (let i = 0; i < arr.length; i++){
//         for (let j = i + 1; j < arr.length; j++){
//             if (arr[i] > arr[j]) {
//                 //  swaping
//               [arr[i] , arr[j]] = [arr[j] , arr[i]]
//             }
//         }
//     }
//     return arr
// };

// console.log(sortArr([2, 5, 1, 55, 33]));

// Q-4 Remove duplicates from an array

// method-1
// function removeDublicate(arr) {
//   let result = [];

//   for (let i = 0; i < arr.length; i++) {
//     if (!result.includes(arr[i])) {
//       result.push(arr[i]);
//     }
//   }
//   return result;
// }

// console.log(removeDublicate([2, 1, 5, 6, 4, 5, 6, 3]));

// method-2

// function removeDublicate(arr) {
//     const seen = {};
//     const result = [];

//     for (let val of arr) {
//         if (!seen[val]) {
//             seen[val] = true;
//             result.push(val)
//         }
//     };
//     return result;
// }

//  console.log(removeDublicate([2, 1, 5, 6, 4, 5, 6, 3]));

// Q-5 find dublicate number in arr

// function findDuplicate(arr){
//     const seen = {};
//     const dublicateNum = [];

//     for (let val of arr) {
//         if (!seen[val]) {
//             seen[val] = true
//         } else {
//             dublicateNum.push(val)
//         }
//     };
//     return dublicateNum;
// }

// console.log(findDuplicate([2, 1, 5, 6, 4, 5, 6, 3]));

// Q-6 find missing number in the arr

// Method-1
// function missingNum(arr) {
//   const maxVal = Math.max(...arr);

//   const fullArr = [];
//   for (let i = 1; i <= maxVal - 1; i++) {
//     fullArr.push(i);
//   }

//   const missNum = fullArr.filter((item) => {
//     if (!arr.includes(item)) {
//       return item;
//     }
//   });
//   return missNum;
// }

// console.log(missingNum([2, 4, 8, 10, 20]));

// method-2
// function missingNum(arr) {
//   const maxVal = Math.max(...arr);
//   let set = new Set(arr);
//   console.log("set==", set);
//   const missNum = [];

//   for (let i = 1; i <= maxVal; i++) {
//     if (!set.has(i)) {
//       missNum.push(i);
//     }
//   }
//   return missNum;
// }

// console.log(missingNum([2, 4, 8, 10, 20]));

//  Q-7 Find the second largest number
// function findSecLar(arr) {
//   const sortedArr = arr.sort((a, b) => b - a);
//   const secondLar = sortedArr[1];
//   return secondLar;
// }

// console.log(findSecLar([2, 4, 2, 1, 5, 33, 30]));

// Q-8 Count the frequency of each element in an array

// function countFreq(arr) {
//   let seen = {};

//   for (let item of arr) {
//     if (!seen[item]) {
//       seen[item] = 1;
//     } else {
//       seen[item] += 1;
//     }
//   }
//   console.log(seen);
// }

// countFreq([2, 4, 2, 2, 4, 33, 4, 2, 1, 5, 33, 33, 30]);

// Q-9 Check if two arrays are equal (same elements, any order)

// function checkEqalArr(arr1 , arr2) {

//     if (arr1.length !== arr2.length) return false

//     for (let item of arr1) {
//         if (arr2.includes(item)) {
//             return true
//         } else {
//             false
//         }
//     }
// };

// console.log(checkEqalArr([1,2,4,6,9,7] , [2,1,4,7,6,9]))

// Q-10 Merge two sorted arrays

// method-1
// const mergeShortedArr = (arr1, arr2) => {
//     return [...arr1 , ...arr2]
// }

// console.log(mergeShortedArr([1, 2, 3, 4, 5], [6, 7, 8, 9]));

// method-2

// const mergeTwoSortedArr = (arr1, arr2) => {
//     let i = 0;
//     let j = 0;
//     let result =[]

//     // compare which one is small and push in the array
//     while (i < arr1.length && j < arr2.length) {

//         if (arr1[i] < arr2[j]) {
//             result.push(arr1[i]);
//             i++
//         } else {
//             result.push(arr2[j]);
//             j++
//         }
//     }

//     // now push remaining
//     while (i < arr1.length) {
//         result.push(arr1[i]);
//         i++
//     }
//      while (j < arr2.length) {
//        result.push(arr2[j]);
//        j++;
//     }

//     return result;
// }

// console.log(mergeTwoSortedArr([1, 3, 5 ], [2, 4, 6 ]));

// Q-11 Rotate an array by k positions

// method-1

// step - 1
// Step 1: Reverse entire array →
// [7, 6, 5, 4, 3, 2, 1];

// Step 2: Reverse first k (3) elements →
// [5,6,7,4,3,2,1]

// Step 3: Reverse remaining elements →
// [5,6,7,1,2,3,4]

// Final Answer:
// [5,6,7,1,2,3,4]

// const rotateArrByK = (arr, k) => {
//     k = k % arr.length;
//     // step-1
//      arr.reverse();

//     // step-2
//     const firsthalf = arr.splice(0, k).reverse();
//     const secondHalp = arr.splice(0, arr.length).reverse();

//     return [...firsthalf, ...secondHalp];

// }

// second-method

// const rotateArrByK = (arr, k) => {
//     k = k % arr.length;

//      function reverseArr(start, end) {
//          while (start < end) {
//              [arr[start], arr[end]] = [arr[end], arr[start]];
//              start++;
//              end--
//         }
//     };

//     // step -1
//     reverseArr(0, arr.length - 1);

//     // step-2
//     reverseArr(0, k - 1)

//     // step-3
//     reverseArr(k, arr.length - 1)

//     return arr;
// }

// console.log(rotateArrByK([1, 2, 3, 4, 5, 6, 7], 3));

// 🔹 General / Logical questions

// Q-12 FizzBuzz (classic — multiples of 3 & 5)

// const FizzBuzz = (num) => {
//     if (num % 3 === 0 && num % 5 === 0) {
//       console.log("fizzzzz");
//     } else {
//       console.log("buzzz");
//     }
// }

// FizzBuzz(30);

// Q-13 Swap two variables without using a third

// let a = 10;
// let b = 20;

// a = a + b;
// b = a - b;
// a = a - b;

// console.log("a =" ,a);
// console.log("b= " ,b);

// Q-14 Find factorial of a number

// const factorial = (num) => {
//     let fact = 1;

//     while (num > 0) {
//         fact = fact * num;
//         num--
//     }
//     return fact
// };

// console.log(factorial(10))

// Q-15 Generate Fibonacci sequence up to n

// function fib(n) {
//     let a = 0;
//     let b = 1;
//     let result = [];

//     for (let i = 0; i < n; i++){
//         result.push(a);

//         [a,b] = [b , a+b]
//     }

//     return result;
// }

// console.log(fib(8))

// Q-16 Find the sum of digits of a number

// function sumOfdigits(num) {
//   let sum = 0;

//   while (num > 0) {
//     let remaining = num % 10;
//     sum += remaining;
//     num = Math.floor(num / 10);
//   }
//   return sum;
// }

// console.log(sumOfdigits(275));

// Q- 17 Check if a number is prime

// function checkPrime(num) {
//   if (num < 2) {
//     console.log("Not a prime number");
//     return;
//   }

//   for (let i = 2; i <= Math.sqrt(num); i++) {
//     if (num % i === 0) {
//       console.log("This is NOT a prime number");
//       return;
//     }
//   }

//   console.log("This IS a prime number");
// }

// checkPrime(3);

// Q-18 Reverse a string without using built-in methods

// function reverseStr(str) {
//   let result = [];
//   for (let i = str.length - 1; i >= 0; i--) {
//     result.push(str[i]);
//   }
//   return result.join("");
// }

// console.log(reverseStr("kamran"));

// Q-19  Check if a string is a palindrome

// function checkPalindrom(str) {
//   let reverseStr = str.split("").reverse().join("");

//   if (str === reverseStr) {
//     console.log("string is palindrom ")
//   } else {
//         console.log("string is not palindrom ");

//   }
// }

// checkPalindrom("madama")

// Q-20  Count vowels and consonants

// function countVowels(str) {

// method-1
//   let vowelsnum = [];
//   let consonantsnum = [];

//   const vowels = ["a", "e", "i", "o", "u"];
//   let strArr = str.split("");
//   strArr.filter((char) => {
//     if (vowels.includes(char)) {
//       vowelsnum.push(char);
//     } else {
//       consonantsnum.push(char);
//     }
//   });
//   let result = {
//     vowelsCount: vowelsnum.length,
//     consonantCount: consonantsnum.length,
//   };

//   return result;
// }

// const result = countVowels("kamraneiihhh");
// console.log("vowelsCount", result.vowelsCount);
// console.log("consonantsnum", result.consonantCount);

// method-2

// function countVowels(str) {
//   let vowelscount = 0;
//   let consonentCount = 0;

//   let vowels = "aeiou";

//   for (let char of str) {
//     if (vowels.includes(char)) {
//       vowelscount++;
//     } else {
//       consonentCount++;
//     }
//   }
//   return { vowelscount, consonentCount };
// }

// const { vowelscount, consonentCount } = countVowels("kamraneihh");
// console.log("vowelsCount", vowelscount);
// console.log("consonantsnum", consonentCount);

// Q-21 Find the first non-repeating character

// function nonrepeatingfirstChar(str) {
//   let strArr = str.split("");
//   let i = 0;
//   let j = i + 1;
//   let firstnonRepeat;

//   while (i < strArr.length) {
//     if (strArr[i] === strArr[j]) {
//       i=i+2;
//       j=j+2;
//     } else {
//       firstnonRepeat = str[i];
//       break;
//     }
//   }

//   return firstnonRepeat;
// }

// console.log(nonrepeatingfirstChar("aabbccdeer"))


// Q-22 Check if two strings are anagrams

// function checkanagrams(str1, str2) {
//     if (str1.length !== str2.length) {
//         return false
//     }

//     reverseStr = str1.split(" ").reverse().join(" ")
//     if (reverseStr === str2) {
//         return true
//     } else {
//         return false
//     }
// }

// console.log(checkanagrams("madam" , "madam"));


// Q-23 flatten array with levels

// function flattenArrLevel(arr, depth) {
//     if (depth === 0) return arr;

//     let result = [];
     
//     arr.forEach(item => {
//         if (Array.isArray(item)) {
//              result.push(...flattenArrLevel(item , depth-1))
//         }
//         else {
//             result.push(item);
//         }
//     })

//     return result;
// }

// const nestedArr = [2,3,[4,5,66,[77,55,[99,56]]],10]
// console.log(flattenArrLevel(nestedArr , 2))


// Q-24 Convert a string to title case (hello world → Hello World)

// function toTitleCase(str) {
//   return str
//     .split(" ")
//     .map((word) => word.charAt(0).toUpperCase() + word.slice(1).toLowerCase())
//     .join(" ");
// }

// console.log(toTitleCase("hello world"));


// Q-25 Replace all spaces in a string with -

function removeSpace(str) {
    return str.split(" ").join("-");

};

console.log(removeSpace("kamran Ansari"))