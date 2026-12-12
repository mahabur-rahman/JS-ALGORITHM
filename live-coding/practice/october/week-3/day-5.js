// W3 D5 — Topic 13: Hashing 2 — Grouping · Top K
// Branch: october/week-3-day-5
// Status: in progress (12 Dec 2026)
// Study order: concept + small walkthrough first, then each problem prompt.
// Do not repeat any exact problem already completed.
// Full day plan and canonical LeetCode statements:
// live-coding/month-1-october/october-plan.md (Day 19)

// P13.6 — Group Key: sorted-string and character-count signatures
// P13.7 — Frequency Buckets: use frequency as the bucket index

// H5 — LeetCode 49: Group Anagrams
// https://leetcode.com/problems/group-anagrams/
// H6 — LeetCode 347: Top K Frequent Elements
// https://leetcode.com/problems/top-k-frequent-elements/
// Optional H7 — LeetCode 290: Word Pattern — skipped for now

// Add your own practice code below after the concept walkthroughs.

// const word = "tea";
// const letters = word.split("");

// console.log("অক্ষরগুলো:", letters); // ["t", "e", "a"]

// letters.sort();
// console.log("সাজানো অক্ষর:", letters); // ["a", "e", "t"]

// const key = letters.join("");
// console.log("Group key:", key); // "aet"

/**
 * @param {string} word
 * @return {string}
 */
// function makeAnagramKey(word) {

//     const letters = word.split('')

//     const sortedLetters = letters.sort()

//     const anagramKey = sortedLetters.join('')

//     return anagramKey
// }

// const word = "tea";

// console.log(makeAnagramKey(word));

/**
 * @param {Object<string, number>} frequencies
 * @return {string[][]}
 */
// function buildFrequencyBuckets(frequencies) {
//   const values = Object.values(frequencies);
//   const maxFrequency = Math.max(0, ...values);

//   const buckets = Array.from({ length: maxFrequency + 1 }, () => []);

//   for (const [item, frequency] of Object.entries(frequencies)) {
//     buckets[frequency].push(item);
//   }

//   return buckets;
// }

// const frequencies = {
//   apple: 3,
//   banana: 2,
//   pear: 1,
// };

// console.log(buildFrequencyBuckets(frequencies));

// /**
//  * @param {string} word
//  * @return {number[]}
//  */
// function letterCounts(word) {
//   // Step 1: Create an array of 26 zeros
//   const counts = Array(26).fill(0);

//   // Step 2: Loop through each character of the word

//   for (let i = 0; i < word.length; i++) {
//     const letter = word[i];

//     // Step 3: Find the array index
//     const index = letter.charCodeAt(0) - "a".charCodeAt(0);

//     // Increase the count
//     counts[index]++;
//   }

//   return counts;
// }

// console.log(letterCounts("tea"));

/**
 * @param {string[]} strs
 * @return {string[][]}
 */
// var groupAnagrams = function (strs) {
//   // Step 1 & 2: Create a Map to store anagram groups
//   const groups = new Map();

//   // Step 3: Group words using their signature
//   for (const word of strs) {
//     // Create Anagram Signature
//     const signature = word.split("").sort().join("");

//     // Check if signature already exists
//     if (groups.has(signature)) {
//       groups.get(signature).push(word);
//     } else {
//       groups.set(signature, [word]);
//     }
//   }

//   // Step 4: Return all groups
//   return Array.from(groups.values());
// };

// // Example 1
// console.log(
//   groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"])
// );

/**
 * @param {number[]} nums
 * @return {Map<number, number>}
 */
// function countFrequencies(nums) {
//   // Step 1: Create an empty Map
//   const numberMap = new Map();
//   // Step 2: Loop through the input array

//   for (const num of nums) {
//     // Step 3: Check whether the number exists in the Map

//     if (numberMap.has(num)) {
//       numberMap.set(num, numberMap.get(num) + 1);
//     } else {
//       numberMap.set(num, 1);
//     }
//   }

//   // Step 5: Return the frequency Map

//   return numberMap;
// }

// // Example 1
// console.log(countFrequencies([1, 1, 1, 2, 2, 3, 4]));
// Expected: Map(4) { 1 => 3, 2 => 2, 3 => 1, 4 => 1 }

/**
 * @param {number[]} nums
 * @param {number} k
 * @return {number[]}
 */
// var topKFrequent = function (nums, k) {
//   // Step 1: Count the frequency of each number
//   const counts = new Map();

//   for (const num of nums) {
//     if (counts.has(num)) {
//       counts.set(num, counts.get(num) + 1);
//     } else {
//       counts.set(num, 1);
//     }
//   }

//   // Step 2: Find the maximum frequency
//   let maxFrequency = 0;

//   for (const [num, frequency] of counts) {
//     if (frequency > maxFrequency) {
//       maxFrequency = frequency;
//     }
//   }

//   // Step 3: Create buckets based on frequency
//   const buckets = Array.from(
//     { length: maxFrequency + 1 },
//     () => []
//   );

//   for (const [num, frequency] of counts) {
//     buckets[frequency].push(num);
//   }

//   // Step 4: Collect the k most frequent numbers
//   const result = [];

//   for (let i = maxFrequency; i >= 1; i--) {
//     for (const num of buckets[i]) {
//       result.push(num);

//       if (result.length === k) {
//         return result;
//       }
//     }
//   }

//   // Step 5: Return the result
//   return result;
// };

// console.log(topKFrequent([1, 1, 1, 2, 2, 3], 2));
// Expected: [1, 2]

// H6 — LeetCode 347: user solution and submission complete (12 Dec 2026).
