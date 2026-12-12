# TRACKER — Progress · Re-solve · মূল্যায়ন

> প্রতিদিন শেষে আমাকে লেখো `done W_ D_` + কোথায় আটকেছিলে / কত নম্বর hint লেগেছে।
> আমি এই file update করব। তুমি নিজেও লিখতে পারো।

### Sync নিয়ম (একই তথ্য দুই জায়গায় থাকবে না)
| তথ্য | একমাত্র জায়গা |
|---|---|
| কোন problem / phase শেষ হয়েছে | **মাসের plan file** (`october-plan.md`, `november-plan.md`, `december-plan.md`) — <span style="color:red">**🔴 DONE**</span> চিহ্ন |
| এখন কোথায়, মোট সংখ্যা | এই file — "এখন কোথায়" |
| দিনের সারাংশ (এক লাইন) | এই file — "দৈনিক Log" |
| শুধু কঠিন problem (Hint ≥ 3 বা re-solve fail) | এই file — "Problem Log" |
| কবে কী আবার solve | এই file — "Re-solve Queue" |
| তোমার code | `practice/` |
| কী শিখলাম (নিয়ম, ফাঁদ, প্রতিটা problem-এর complexity) | `LEARNED.md` |

---

## এখন কোথায়

| | |
|---|---|
| **বর্তমান দিন** | W3 D5 — H5 LC 49 submission status pending; W3 D1–D4 সম্পন্ন। W3 D6 plan প্রস্তুত, lesson শুরু হয়নি। |
| **পরের কাজ** | H5 LC 49 submission status নিশ্চিত; তারপর D5 close করে D6 concepts শুরু। H6 LC 347 সম্পন্ন। |
| **বর্তমান branch** | `october/week-3-day-6` (D6 planning; D5 status pending) |
| **পিছিয়ে আছি?** | W3 D5 চলছে ১২ ডিসে; calendar date ছিল ২৩ অক্টো। |
| **শেষ পাস করা Gate** | ✅ Topic 1 Variables & Memory (৬ অক্টো) · ✅ Topic 2 Data Types (৭ অক্টো) · ✅ Topic 3 Operators & Coercion (৮ অক্টো) · ✅ Topic 4 Conditions (৯ অক্টো) · ✅ Topic 5 Loops (১৮ অক্টো) · ✅ Topic 6 Functions (১৮ অক্টো) · ✅ Topic 7 Numbers & Math (২১ অক্টো) · ✅ Topic 8 Basic Problem Solving (২৪ অক্টো) · ✅ Topic 9 Big-O (২৯ অক্টো) · ✅ Topic 10 Strings (৫ নভে) · ✅ Topic 11 Arrays (১৭ নভে) · ✅ Topic 12 Objects (২৫ নভে, user-confirmed) |
| **★ শেষ (মোট)** | 31 |
| **★ Day +7 re-solve পাস** | 0 |
| **Mock interview দেওয়া** | 0 / 6 |

---

## দৈনিক Log

| তারিখ | দিন | Topic | ★ শেষ / মোট | সবচেয়ে বেশি hint | আত্মবিশ্বাস (১–১০) | কোথায় আটকেছি (এক লাইন) |
|---|---|---|---|---|---|---|
| ৫ অক্টো | W1 D1 (১/৩) | Variables & Memory — phase 1.1–1.6 + Swap (৪ উপায়) + updateName | 2 / 4 | Hint 6 (updateName-এ `name: newName`) | — | `max`-এ let/const; `const` object-এ নতুন property যোগ করা যায়; primitive copy (`saved`); object-এ `key: value` আর shorthand-এর নিয়ম; spread = shallow |
| ৬ অক্টো | W1 D1 (২/৩) | ★ 1.3 Add Item · Topic 1 Gate ✅ · Topic 2 phase 2.1–2.3 | 3 / 4 | Hint 3 (Add Item: `push` length ফেরত দেয়) | — | return value দেখে test করা, আসল input-ও print করতে হয়; `push` → length; যাচাই প্রশ্নের কারণ লেখা বাদ পড়ছে |
| ৭ অক্টো | W1 D1 (৩/৩) ✅ | ★ 2.1 getType · Topic 2 Gate ✅ | 4 / 4 | Hint 2 (getType-এ value-এর বদলে নাম ফেরত) | — | `return` value বনাম type-এর নাম; guard-এর ক্রম |
| ৭–৯ অক্টো | W1 D2 ✅ | Warm-up Apply Discount · Topic 3 (৫ phase) + Gate ✅ · Topic 4 (৪ phase) · ★ getPort, canAccess, FizzBuzz, Grade, Leap Year · Topic 4 Gate ✅ | 5 / 5 | Hint 3 (Apply Discount: `price - percent` আর shorthand `result`) | — | shorthand-এ ভুল key (দ্বিতীয়বার); percent সূত্র; `&&` value ফেরত দেয় → `Boolean()`; `/` বনাম `%`; output string হুবহু (`FizzBuzz`); NaN-এর ফাঁদ (`typeof NaN` = number, `!== NaN` সবসময় true → `Number.isNaN`); `return` ছাড়া value হারায়; যাচাই প্রশ্নের "কেন" অংশ এখনো বাদ পড়ছে |
| ৯–১৩ অক্টো | W1 D3 ✅ | Topic 5 Loops (৫ phase) · ★ Odd-Index Sum (সামনে + পেছনে), 1512 Good Pairs, 1672 Richest Wealth, 5.4 First Descent · Topic 5 Gate (উত্তর ঠিক, যাচাই বাকি) | 4 / 4 | Hint 2 | — | label-এ index বনাম value গুলিয়ে ফেলা; "কেন"/dry-run অংশ বাদ; nested-এ ভেতরের accumulator বাইরের loop-এর ভেতরে; Gate-এর উত্তর chat-এ paste হয়েছে, `countIncreases` file-এ নিজে টাইপ হয়নি আর "কেন" follow-up বাদ গেছে |
| ১৩–১৪ অক্টো | W1 D4 (চলছে) | Topic 6 Functions — 6.1–6.4 · 6.5 callback (calculate, repeat) · LC 2703 ✅ · October plan-এ 6.5–6.6 ও LC 2667 DONE | 0 / 4 | Hint 2 (describeProduct) | — | "কেন" অংশ বারবার বাদ; output হুবহু না (`unknown` বনাম `Unknown`); অদরকারি `if`; `Math.round` দশমিক মুছে দেয় — একটা input-এ test; file save না করে "done"; P6.5a/P6.5b নিজের হাতে আবার লেখা বাকি |
| ১৫–১৮ অক্টো | W1 D4 ✅ | P6.6 Valid PIN · P6.7a Countdown · P6.7b Sum to N · ★6.1–★6.4 · Topic 6 Gate · Topic 5 warm-up Gate সম্পন্ন | 4 / 4 | — | — | Recursion-এর base case ও call stack; `sum`-এ accumulator, rest array; `map`-এ index callback-এ পাঠানো; `filter`-এ truthy/falsy; repeated function call-এ current value; output string exact match করতে হবে (`length` lowercase); loop boundary, nested-pair count ও early-return complexity যাচাই |
| ২০–২১ অক্টো | W1 D5 ✅ | Topic 7 Numbers & Math — Phase 7.1–7.6, ★7.1–7.4 ও Gate সম্পন্ন; ○7.5 Armstrong skip | 4 / 4 | — | — | Digit extraction/count, divisor pairs, product−sum, reverse overflow, half-reversal palindrome, prime O(n)→O(√n); English √n reasoning; নতুন sumEvenDigits problem ও complexity Gate-এ ঠিক |
| ২২–২৪ অক্টো | W1 D6 ✅ | Topic 8 Basic Problem Solving — P8.1–P8.4, ★8.1–8.5 ও Gate সম্পন্ন | 5 / 5 | — | — | Min/Max-এ data থেকে শুরু; Search-এ early return; Build-এ output array; second max-এ duplicate বাদ; run-এ current/max length; trace: `[3,8,5,2]`-এ count `0→1→1→2`; vowel/consonant O(n)/O(n); first negative balance O(n)/O(1); Gate-এ average বের করতে accumulation, পরে count — O(n)/O(1) |
| ২৪–২৫ অক্টো | W1 D7 ✅ | User-confirmed Week 1 complete; FizzBuzz, First Descent, Reverse Integer; D7.1 LC 674 solution/trace/complexity; 8.3/8.5 duplicate বলে skip | 1 / 1 | — | — | পুনরায় একই problem বাধ্যতামূলক নয়; LCIS example-এর সঠিক output 4; Week Review complete বলে user নিশ্চিত করেছেন, বিস্তারিত উত্তর নথিভুক্ত নয় |
| ২৫–২৭ অক্টো | W2 D1 ✅ | Topic 9 Big-O 1 — P9.1–P9.6 ও B1-এর নতুন pattern; P9.2/B2 duplicate বলে skip, B3 optional skip | 1 / 1 | — | — | single/nested/sequential loops, halving, fixed inner loop, shared counter, recursion tree; Time ও Auxiliary Space growth আলাদা করা |
| ২৭–২৯ অক্টো | W2 D2 ✅ | Topic 9 Big-O 2 — P9.7–P9.10; ★ LC 217, B5; Gate LC 349 (code + complexity) | 3 / 3 | — | — | LC 217 Set O(n) average/O(n) aux; B5 repeated `shift` O(n²), prefixes O(n²) time/output; LC 349 `O(n+m)` avg time, `O(n+m)` aux, `O(min(n,m))` output; constraints-inform choice |
| ২৯ অক্টো–১ নভে | W2 D3 ✅ | Topic 10 Strings 1 core — P10.1–P10.7; ★ LC 344 Reverse String manual two-pointer in-place + O(n)/O(1); ★ LC 125 Valid Palindrome two-pointer + alphanumeric skip + lowercase compare, O(n)/O(1). LC 242 Valid Anagram object-count solution submit করা হয়েছে (আগে শেষ) | 2 / 2 ★ | — | — | দুই pointer দিয়ে swap; palindrome-এ non-alphanumeric skip, case ignore; empty-cleaned input true; code ও complexity complete। LC 344/125 LeetCode submission status নিশ্চিত নয়; optional Capitalize Words বাদ দেওয়া যাবে |
| ১ নভে | W2 D4 (branch তৈরি, শেখা শুরু হয়নি) | Topic 10 Strings 2 — পরের checklist P10.8–P10.11, ★ S5–S7, Topic 10 Gate; LC 242 duplicate skip | 0 / 3 ★ (pending) | — | — | প্রতিটি ★ problem-এর আগে concept + ছোট ধাপ; LC 242 repeat নয়; ○ S8–S10 optional |
| ৩–৫ নভে | W2 D4 ✅ | P10.8–P10.11, LC 387/14/151, Topic 10 Gate; তিন LC submission user-confirmed | 3 / 3 ★ | — | — | LC 151-এর split-free variant repeat না করার পছন্দে বাদ |
| ৫ নভে | W2 D5 ✅ | P11.1–P11.7; LC 268 range + includes approach; LC 88 splice + numeric sort approach | 2 / 2 ★ | — | — | LC 268 O(n²)/O(n); LC 88 O((m+n) log(m+n)); alternate follow-ups no-repeat পছন্দে বাদ; A3 optional বাদ |
| ৫–৯ নভে | W2 D6 ✅ | P11.8–P11.10; LC 189 Rotate Array; LC 121 Best Time to Buy and Sell Stock | 2 / 2 ★ | — | — | LC 189 O(n) time/O(k) aux; O(1) follow-up repeat নয়; LC 121 O(n)/O(1); A6 duplicate বলে skip |
| ১০–১৩ নভে | W2 D7 ✅ | P1 Chunk Array (LC 2677; code/complexity), P2 Unique By, U1 First Repeated Log Message — ৩টি ★ সম্পন্ন; P3 Range ঐচ্ছিকভাবে practice | 3 / 3 ★ | — | — | P1-এর LeetCode submission নিশ্চিত নয়। P3-তে `step === 0` guard equality check-এর আগে দরকার; optional, Day 7 completion আটকে রাখে না। Week Review user-complete বলেছেন; reflection-এর উত্তর নেই। Topic 11 final Gate বাকি |
| ১৬ নভে | W3 D1 ✅ | P11.11–P11.14; LC 53 Maximum Subarray ও LC 169 Majority Element — code, complexity ও submission সম্পন্ন; A9 ঐচ্ছিক বাদ | 2 / 2 ★ | — | — | Subarray count `n(n+1)/2`; brute O(n³) → running sum O(n²) → Kadane O(n); Boyer–Moore O(n)/O(1); আগে করা problem repeat নয়। Topic 11 Gate W3 D2-এর পরে |
| ১৭ নভে | W3 D2 ✅ | P11.15 Left Products, P11.16 Right Products, P11.17 missing value with Set; LC 238 Product Except Self solve, submit ও complexity complete; A11/A12 optional বাদ | 1 / 1 ★ | — | — | LC 238 O(n) time/O(1) auxiliary/O(n) output; P11.17 Set approach O(n) auxiliary, index-marker trace discussed but in-place version not coded; user-confirmed complete |
| ২৫ নভে | W3 D3 ✅ | Topic 12 Objects; P12.1–P12.8; O1 + LC 2631, O2 + LC 819 submissions; O3 Flatten Object code complete; O4/O5 optional বাদ | 3 / 3 ★ | — | — | O3 output correct; recursive merge Time worst O(nh) discussed, optimization not done; user asked to count Day 3 complete; Day 4 no-repeat rule documented |
| ২৬ নভে | W3 D4 ✅ | Topic 13 Hashing 1: Map API, type/reference keys, `??`, delete/iteration; custom Process Map Commands + complexity | 1 / 1 ★ (adapted) | — | — | Time O(q) avg, auxiliary O(k), output O(r); Set/frequency/LC 217/349 and Two Sum full problem not repeated; H4 optional বাদ |
| ১২ ডিসে | W3 D5 🟡 | P13.6 sorted + count signature; P13.7 buckets; H5 LC 49 solution reviewed; H6 LC 347 bucket solution + submission complete | 1 / 2 ★ | — | — | Branch `october/week-3-day-5`; H5 submission status confirm বাকি; H7 optional বাদ; আগে করা exact problem repeat নয় |

---

## Problem Log

যেসব ★ problem-এ **Hint 3 বা বেশি** লেগেছে, অথবা re-solve-এ fail করেছি — শুধু সেগুলো এখানে (বাকিগুলো week file-এর checkbox-এ)।

| Problem | Pattern | প্রথম তারিখ | Hint | কী মিস করেছিলাম | Re-solve +1 | +3 | +7 |
|---|---|---|---|---|---|---|---|
| Update Without Mutating (`updateName`) | Variables & Memory (reference) | ৫ অক্টো | 6 | object-এ `key: value` — বাঁয়ে key, ডানে variable; shorthand শুধু নাম এক হলে; spread shallow + ক্রম | ✅ variant (Add Item, ৬ অক্টো) | W1 D2 (variant) | ১২ অক্টো (variant) |
| Add Item: Two Ways | Variables & Memory (mutation) | ৬ অক্টো | 3 | `push` array না, নতুন length ফেরত দেয়; mutation-এ আসল input-ও print করে test | — | W1 D3 (variant) | ১৩ অক্টো (variant) |
| Apply Discount (warm-up) | Variables & Memory + Operators | ৭ অক্টো | 3 | object shorthand-এ ভুল key আবার (`result`); percent = `price * percent / 100`; একটা example-এ মিললেই ঠিক না — দুটো input-এ test | — | W1 D4 (variant) | ১৪ অক্টো (variant) |

---

## Re-solve Queue (আজ/সামনে কী আবার করতে হবে)

| তারিখ | Problem | ধাপ (+1 / +3 / +7) |
|---|---|---|
| ✅ ৬ অক্টো | Variant: Add Item (reference/mutation) — updateName-এর +1 | +1 |
| ✅ ৭ অক্টো | Variant: Apply Discount — object update without mutating | +3 |
| ✅ ৯ অক্টো | Variant: `push` return value — Phase 5.1-এর ছোট problem-এ | +3 |
| W2 Strings/Arrays-এর পর | LeetCode 1154 Day of the Year (isLeapYear কাজে লাগবে) · HackerRank Grading Students | variant |
| ১২–১৩ অক্টো | Variant: reference copy + typeof/null মিশ্র | +7 |
| ✅ ১৮ অক্টো | Topic 5 Gate যাচাই: `countIncreases` নিজে টাইপ + ৩টা "কেন" (loop boundary · nested pair count · firstDescent-এর best/worst case) | Gate |
| ✅ ২৫ অক্টো / 5.2 pending | 5.4 First Descent re-solve সম্পন্ন; Good Pairs | Day 7 / +1 / +3 / +7 |

---

## Pattern আত্মবিশ্বাস (প্রতি মাস শেষে update)

| Pattern | অক্টোবর | নভেম্বর | ডিসেম্বর |
|---|---|---|---|
| Loops / basic | | | |
| Big-O হিসাব | | | |
| Strings | | | |
| Arrays | | | |
| Hashing | | | |
| Sorting | | | |
| Binary Search | — | | |
| Two Pointers | — | | |
| Sliding Window | — | | |
| Prefix Sum | — | | |
| Recursion | — | | |
| Linked List | — | | |
| Stack / Monotonic | — | | |
| Queue | — | | |
| Tree (DFS/BFS) | — | | |
| BST | — | — | |
| Heap | — | — | |
| Intervals | — | — | |
| Matrix | — | — | |
| Graph | — | — | |
| Topo / Union Find / Dijkstra | — | — | |
| Backtracking | — | — | |
| Greedy | — | — | |
| DP | — | — | |
| Bit / Trie / Math | — | — | |
| Practical JS / Async | | | |

(১–৫: ১ = দেখলে ভয়, ৩ = hint নিয়ে পারি, ৫ = ফাঁকা editor থেকে আত্মবিশ্বাসে)

---

## Mock Interview Log

| # | তারিখ | Problem | Understand | Approach | Code | Test | Communication | মন্তব্য |
|---|---|---|---|---|---|---|---|---|
| 1 | ২৯ নভেম্বর | | | | | | | |
| 2 | ৬ ডিসেম্বর | | | | | | | |
| 3 | ১৩ ডিসেম্বর | | | | | | | |
| 4 | ২০ ডিসেম্বর | | | | | | | |
| 5 | ২৭ ডিসেম্বর | | | | | | | |
| Final | ৩১ ডিসেম্বর | | | | | | | |

---

## মাসিক মূল্যায়ন

### অক্টোবর (১ নভেম্বর)
_W4 Day 7-এর প্রশ্নের উত্তর এখানে।_

### নভেম্বর (২৯ নভেম্বর)
_W8 Day 7-এর প্রশ্নের উত্তর এখানে।_

### ডিসেম্বর / ৩ মাস (৩১ ডিসেম্বর)
_final-days Day 4-এর প্রশ্নের উত্তর এখানে।_

---

## Plan পরিবর্তনের ইতিহাস

| তারিখ | পরিবর্তন | কারণ |
|---|---|---|
| ৪ অক্টোবর | Plan তৈরি — শুরু ৫ অক্টোবর (সোম) | — |
| ১৩ অক্টোবর | নিয়ম ৬–৮ যোগ (real-life example, solve-এর আগে ভাবনা, complexity মাপার পদ্ধতি) · `LEARNED.md` তৈরি · Claude `practice/`-এ কিছু লিখবে না | তোমার অনুরোধ |
| ১৫ অক্টোবর | Tracker ও Learned-কে W1 D4-এর সাম্প্রতিক plan marker-এর সাথে sync · একবারে একটি concept/problem ধাপে শেখানোর পছন্দ নথিভুক্ত · P6.6 Valid PIN-এ resume point নিশ্চিত | তোমার অনুরোধ |
| ১৩ নভেম্বর | W2 D7-এর ৩টি ★ complete ও optional P3 status sync; main update; W3 D1 branch/scaffold তৈরি | তোমার অনুরোধ |
| ১৬ নভেম্বর | W3 D1 complete; LC 53 ও LC 169 submission confirm; A9 optional বাদ; docs sync ও main merge | তোমার অনুরোধ |
| ১৭ নভেম্বর | W3 D2 complete; P11.15–P11.17 ও LC 238 status sync; A11/A12 optional বাদ; docs main-এ merge; W3 D3 branch ও file তৈরি | তোমার অনুরোধ |
| ২৫ নভেম্বর | W3 D3 user-confirmed complete; P12.1–P12.8, O1/O2 LeetCode submissions ও O3 complexity note sync; Day 4 duplicate topics/problem skip note; main merge এবং D4 branch/file | তোমার অনুরোধ |
| ২৬ নভেম্বর | W3 D4 user-confirmed complete; Map Commands + complexity, no-repeat skips ও optional বাদ sync | তোমার অনুরোধ |
