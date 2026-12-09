// W3 D5 — Topic 13: Hashing 2 — Grouping · Top K
// Branch: october/week-3-day-5
// Status: in progress (6 Dec 2026)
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
