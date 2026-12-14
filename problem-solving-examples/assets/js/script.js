// 1. Reverse a String
// Problem: Write a function that takes a string as an argument and returns the string reversed.

// Example:
// Input: "javascript"
// Output: "tpircsavaj"

function reverseString(str) {
  let result = "";
  for (let i = str.length - 1; i >= 0; i--) {
    result = result + str[i];
  }
  return result;
}
console.log(reverseString("javascript"));
console.log(reverseString("ali"));

// 2. Palindrome Check
// Problem: Write a function that checks if a given string is a palindrome (reads the same forwards and backward). It should return true if it is a palindrome and false if it is not.

// Example:
// Input: "madam"
// Output: true
// Input: "hello"
// Output: false

function palindrome(str) {
  let start = 0;
  let end = str.length - 1;
  while (start < end) {
    if (str[start] !== str[end]) {
      return false;
    }
    start++;
    end--;
  }
  return true;
}
console.log(palindrome("madam"));
console.log(palindrome("ali"));

// 3. Find the Maximum Number in an Array
// Problem: Write a function that takes an array of numbers and returns the largest number in it.

// Example:
// Input: [1, 5, 3, 9, 2]
// Output: 9
function findMax(arr) {
  let max = arr[0];
  for (let i = 1; i < arr.length; i++) {
    if (arr[i] > max) {
      max = arr[i];
    }
  }
  return max;
}
console.log(findMax([1, 5, 3, 9, 2]));
console.log(findMax([12, 4, 25, 7, 18]));

// 4. Factorial Calculation
// Problem: Write a function that calculates the factorial of a given number. (The factorial of 5 is 5 * 4 * 3 * 2 * 1).

// Example:
// Input: 5
// Output: 120

function factorial(num) {
  if (num < 0) {
    return "Invalid Number";
  }
  let result = 1;
  for (let i = num; i > 1; i--) {
    result = result * i;
  }
  return result;
}
console.log(factorial(5));
console.log(factorial(4));
console.log(factorial(0));
console.log(factorial(-3));

// 5. Prime Number Check
// Problem: Write a function that takes an integer num and checks if it is a prime number. A prime number is a natural number greater than 1 that has no positive divisors other than 1 and itself. The function should return true if the number is prime and false otherwise.

// Example:
// Input: 7
// Output: true
// Input: 10
// Output: false (because it's divisible by 2 and 5)

function Prime(num) {
  if (num <= 1) {
    return false;
  }
  for (let i = 2; i < num; i++) {
    if (num % i === 0) {
      return false;
    }
  }
  return true;
}
console.log(Prime(7));
console.log(Prime(10));
console.log(Prime(2));
console.log(Prime(1));
console.log(Prime(13));

// 6. Remove Duplicates from an Array
// Problem: Write a function that takes an array and returns a new array containing only the unique elements (no duplicates).

// Example:
// Input: [1, 2, 2, 3, 4, 4, 5]
// Output: [1, 2, 3, 4, 5]

function removeDuplicates(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    let found = false;
    for (let j = 0; j < result.length; j++) {
      if (arr[i] === result[j]) {
        found = true;
        break;
      }
    }
    if (found === false) {
      result[result.length] = arr[i];
    }
  }
  return result;
}
console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
console.log(removeDuplicates([1, 1, 1, 2, 2, 3]));
console.log(removeDuplicates([5, 4, 3, 2, 1]));

// 7. Find the Missing Number in a Sequence
// Problem: You are given an array containing 99 unique numbers whose values range from 1 to 100. Write a function to find the missing number.

// Example:
// Input: An array containing all numbers from 1 to 100 except for the number 55.
// Output: 55

function findMissing(arr) {
  let total = 0;
  let sum = 0;
  for (let i = 1; i <= 100; i++) {
    total = total + i;
  }
  for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
  }
  return total - sum;
}
let numbers = [];
for (let i = 1; i <= 100; i++) {
  if (i !== 55) {
    numbers[numbers.length] = i;
  }
}
console.log(findMissing(numbers));

// 8. Capitalize the First Letter of Each Word
// Problem: Write a function that takes a sentence and returns a new sentence with the first letter of each word capitalized.

// Example:
// Input: "hello world from javascript"
// Output: "Hello World From Javascript"

function capitalizeWords(str) {
  let result = "";
  for (let i = 0; i < str.length; i++) {
    if (i === 0 || str[i - 1] === " ") {
      result = result + str[i].toUpperCase();
    } else {
      result = result + str[i];
    }
  }
  return result;
}
console.log(capitalizeWords("hello world from javascript"));
console.log(capitalizeWords("welcome to my task"));

// 9. Anagram Check
// Problem: Write a function to check if two strings are anagrams of each other (contain the same characters with the same frequency).

// Example:
// Input: "listen", "silent"
// Output: true
// Input: "hello", "world"
// Output: false

function isAnagram(str1, str2) {
  if (str1.length !== str2.length) {
    return false;
  }
  for (let i = 0; i < str1.length; i++) {
    let count1 = 0;
    let count2 = 0;
    for (let j = 0; j < str1.length; j++) {
      if (str1[i] === str1[j]) {
        count1++;
      }
      if (str1[i] === str2[j]) {
        count2++;
      }
    }
    if (count1 !== count2) {
      return false;
    }
  }
  return true;
}
console.log(isAnagram("listen", "silent"));
console.log(isAnagram("hello", "world"));
console.log(isAnagram("ali", "abd"));
console.log(isAnagram("hello", "olleh"));

// 10. Chunk an Array
// Problem: Write a function that takes an array and a size number, and splits the array into subarrays of the specified size.

// Example:
// Input: [1, 2, 3, 4, 5, 6, 7], 3
// Output: [[1, 2, 3], [4, 5, 6], [7]]

function chunkArray(arr, size) {
  if (size <= 0) {
    return [];
  }
  let result = [];
  for (let i = 0; i < arr.length; i += size) {
    let chunk = [];
    for (let j = i; j < i + size && j < arr.length; j++) {
      chunk[chunk.length] = arr[j];
    }
    result[result.length] = chunk;
  }
  return result;
}
console.log(chunkArray([1, 2, 3, 4, 5, 6, 7], 3));
console.log(chunkArray([1, 2, 3, 4, 5], 2));
console.log(chunkArray([10, 20, 30, 40], 1));

// 11. Find a Pair of Numbers that Sum to a Target Value
// Problem: Write a function that takes an array of numbers and a target number, and returns the first pair of numbers from the array that sum up to the target.

// Example:
// Input: [10, 5, 2, 7, 8, 3], 10
// Output: [2, 8]

function findPair(arr, target) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] + arr[j] === target) {
        return [arr[i], arr[j]];
      }
    }
  }
  return [];
}
console.log(findPair([10, 5, 2, 7, 8, 3], 10));
console.log(findPair([1, 4, 6, 8, 3], 7));
console.log(findPair([2, 4, 6, 8], 20));

// 12. Rotate an Array to the Left
// Problem: Write a function that takes an array and a number n, and rotates the array elements to the left by n positions.

// Example:
// Input: [1, 2, 3, 4, 5], 2
// Output: [3, 4, 5, 1, 2]

function rotateToLeft(arr, n) {
  let result = [];
  if (arr.length === 0) {
    return result;
  }
  n = n % arr.length;
  for (let i = n; i < arr.length; i++) {
    result[result.length] = arr[i];
  }
  for (let i = 0; i < n; i++) {
    result[result.length] = arr[i];
  }
  return result;
}
console.log(rotateToLeft([1, 2, 3, 4, 5], 2));
console.log(rotateToLeft([10, 20, 30, 40, 50], 3));
console.log(rotateToLeft([1, 2, 3, 4], 1));

// 13. Find the Intersection of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing only the elements that are common to both arrays (the intersection).

// Example:
// Input: [1, 2, 3, 4], [3, 4, 5, 6]
// Output: [3, 4]

function findIntersection(arr1, arr2) {
  let result = [];
  for (let i = 0; i < arr1.length; i++) {
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        let found = false;
        for (let k = 0; k < result.length; k++) {
          if (result[k] === arr1[i]) {
            found = true;
            break;
          }
        }
        if (found === false) {
          result[result.length] = arr1[i];
        }
        break;
      }
    }
  }
  return result;
}
console.log(findIntersection([1, 2, 3, 4], [3, 4, 5, 6]));
console.log(findIntersection([1, 2, 3, 5], [2, 5, 7, 8]));
console.log(findIntersection([10, 20, 30], [40, 50, 60]));

// 14. Count Character Frequency in a String
// Problem: Write a function that takes a string and returns an object representing a frequency map, where each key is a character and its value is the number of times it appears.

// Example:
// Input: "hello"
// Output: { h: 1, e: 1, l: 2, o: 1 }

function countFrequency(str) {
  let result = {};
  for (let i = 0; i < str.length; i++) {
    let char = str[i];
    if (result[char] === undefined) {
      result[char] = 1;
    } else {
      result[char]++;
    }
  }
  return result;
}
console.log(countFrequency("hello"));
console.log(countFrequency("javascript"));
console.log(countFrequency("alaa"));

// 15. Flatten a Nested Array
// Problem: Write a function that flattens a nested array (an array containing elements that may themselves be arrays) into a single, flat array.

// Example:
// Input: [1, [2, 3], [4, [5, 6]]]
// Output: [1, 2, 3, 4, 5, 6]

function flattenArray(arr) {
  let result = [];
  for (let i = 0; i < arr.length; i++) {
    if (arr[i] instanceof Array) {
      let nested = flattenArray(arr[i]);
      for (let j = 0; j < nested.length; j++) {
        result[result.length] = nested[j];
      }
    } else {
      result[result.length] = arr[i];
    }
  }
  return result;
}
console.log(flattenArray([1, [2, 3], [4, [5, 6]]]));
console.log(
  flattenArray([
    [1, 2],
    [3, 4],
  ]),
);
console.log(flattenArray([1, [2, [3, [4]]]]));

// 16. Find the Longest Word in a Sentence
// Problem: Write a function that takes a sentence and returns the longest word in it. If there are multiple words with the same maximum length, return the first one that appears.

// Example:
// Input: "The quick brown fox jumped over the lazy dog"
// Output: "jumped"

function findLongestWord(str) {
  let word = "";
  let longest = "";
  for (let i = 0; i < str.length; i++) {
    if (str[i] !== " ") {
      word = word + str[i];
    } else {
      if (word.length > longest.length) {
        longest = word;
      }
      word = "";
    }
  }
  if (word.length > longest.length) {
    longest = word;
  }
  return longest;
}
console.log(findLongestWord("The quick brown fox jumped over the lazy dog"));
console.log(findLongestWord("I love javascript programming"));
console.log(findLongestWord("ali alaa aya"));

// 17. Find the Most Frequent Element in an Array
// Problem: Write a function that takes an array of numbers or strings and returns the most frequently occurring element.

// Example:
// Input: [1, 2, 3, 2, 2, 4, 5, 2]
// Output: 2
// Input: ['a', 'b', 'c', 'a', 'b', 'a']
// Output: 'a'

function mostFrequent(arr) {
  let mostFrequent = arr[0];
  let maxCount = 0;
  for (let i = 0; i < arr.length; i++) {
    let count = 0;
    for (let j = 0; j < arr.length; j++) {
      if (arr[i] === arr[j]) {
        count++;
      }
    }
    if (count > maxCount) {
      maxCount = count;
      mostFrequent = arr[i];
    }
  }
  return mostFrequent;
}
console.log(mostFrequent([1, 2, 3, 2, 2, 4, 5, 2]));
console.log(mostFrequent(["a", "b", "c", "a", "b", "a"]));
console.log(mostFrequent([10, 20, 10, 30, 20, 10]));
console.log(mostFrequent(["cat", "dog", "cat", "bird", "dog", "cat"]));

// 18. Sort an Array of Objects by a Property
// Problem: You have an array of objects, where each object represents a person with a name and age. Write a function to sort the array by age in ascending order (from youngest to oldest) without using Array.prototype.sort.

// Example:
// Input: [{ name: "Alice", age: 30 }, { name: "Bob", age: 25 }, { name: "Charlie", age: 35 }]
// Output: [{ name: "Bob", age: 25 }, { name: "Alice", age: 30 }, { name: "Charlie", age: 35 }]
// Solution: (Using Bubble Sort algorithm)

function sortByAge(arr) {
  for (let i = 0; i < arr.length - 1; i++) {
    for (let j = 0; j < arr.length - 1 - i; j++) {
      if (arr[j].age > arr[j + 1].age) {
        let temp = arr[j];
        arr[j] = arr[j + 1];
        arr[j + 1] = temp;
      }
    }
  }
  return arr;
}
let people = [
  { name: "Alice", age: 30 },
  { name: "Bob", age: 25 },
  { name: "Charlie", age: 35 },
];
console.log(sortByAge(people));
console.log(
  sortByAge([
    { name: "Ali", age: 22 },
    { name: "aya", age: 19 },
    { name: "alaa", age: 27 },
  ]),
);

// 19. Find the First Non-Repeating Character
// Problem: Write a function that takes a string and finds the first character that does not repeat.

// Example:
// Input: "swiss"
// Output: "w"
// Input: "aabbcc"
// Output: null (or a suitable message)

function firstNonRepeating(str) {
  for (let i = 0; i < str.length; i++) {
    let count = 0;
    for (let j = 0; j < str.length; j++) {
      if (str[i] === str[j]) {
        count++;
      }
    }
    if (count === 1) {
      return str[i];
    }
  }
  return null;
}
console.log(firstNonRepeating("swiss"));
console.log(firstNonRepeating("aabbcc"));
console.log(firstNonRepeating("hello"));
console.log(firstNonRepeating("javascript"));

// 20. Symmetric Difference of Two Arrays
// Problem: Write a function that takes two arrays and returns a new array containing the elements that are present in one of the arrays, but not in both.

// Example:
// Input: [1, 2, 3], [3, 4, 5]
// Output: [1, 2, 4, 5]

function symmetricDifference(arr1, arr2) {
  let result = [];
  for (let i = 0; i < arr1.length; i++) {
    let found = false;
    for (let j = 0; j < arr2.length; j++) {
      if (arr1[i] === arr2[j]) {
        found = true;
        break;
      }
    }
    if (found === false) {
      result[result.length] = arr1[i];
    }
  }
  for (let i = 0; i < arr2.length; i++) {
    let found = false;
    for (let j = 0; j < arr1.length; j++) {
      if (arr2[i] === arr1[j]) {
        found = true;
        break;
      }
    }
    if (found === false) {
      result[result.length] = arr2[i];
    }
  }
  return result;
}
console.log(symmetricDifference([1, 2, 3], [3, 4, 5]));
console.log(symmetricDifference([1, 2, 3], [2, 3, 4]));
console.log(symmetricDifference([10, 20, 30], [40, 50, 60]));
