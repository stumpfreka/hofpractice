/*
REFRACTOR HINTS (what to use):
A) map
B) find
C) filter
D) reduce (sum)
E) reduce (accumulate {min,max})
F) some
G) every
H) filter + map chain (or map + filter)
I) flatMap (or map + reduce/concat)
J) reduce to groupBy
K) reduce to indexBy
L) filter with indexOf/lastIndexOf OR reduce building a Set/array
M) reduce producing {even, odd}
N) reduce producing a frequency object
O) sort (with comparator) + slice + map (chain)
P) reduce to sums & counts, then map over Object.keys to averages (or a single-pass reduce into { [cat]: {sum,count} })
*/

// ---------- A) map ----------
function doubleNumbers(arr) {
  const out = [];
  for (let i = 0; i < arr.length; i++) {
    out.push(arr[i] * 2);
  }
  return out;
}

// ---------- B) find ----------
function findPremium(products) {
  // return first product with price >= 100
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    if (p.price >= 100) return p;
  }
  return undefined;
}

// ---------- C) filter ----------
function activeUsers(users) {
  const out = [];
  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    if (u.status === "active") out.push(u);
  }
  return out;
}

// ---------- D) reduce (sum) ----------
function sumTotal(nums) {
  let sum = 0;
  for (let i = 0; i < nums.length; i++) {
    sum += nums[i];
  }
  return sum;
}

// ---------- E) reduce (min+max) ----------
function minMax(nums) {
  if (nums.length === 0) return { min: Infinity, max: -Infinity };
  let min = nums[0];
  let max = nums[0];
  for (let i = 1; i < nums.length; i++) {
    if (nums[i] < min) min = nums[i];
    if (nums[i] > max) max = nums[i];
  }
  return { min, max };
}

// ---------- F) some ----------
function anyOverdue(todos, todayISO) {
  const today = Date.parse(todayISO);
  for (let i = 0; i < todos.length; i++) {
    const t = todos[i];
    if (!t.done && Date.parse(t.due) < today) return true;
  }
  return false;
}

// ---------- G) every ----------
function allPassed(scores, passMark) {
  for (let i = 0; i < scores.length; i++) {
    if (scores[i] < passMark) return false;
  }
  return true;
}

// ---------- H) chain (filter + map) ----------
function cleanSlugs(words) {
  const out = [];
  for (let i = 0; i < words.length; i++) {
    const w = String(words[i] || "").trim();
    if (w !== "") {
      out.push(
        w
          .toLowerCase()
          .replace(/\s+/g, "-")
          .replace(/[^a-z0-9-]/g, "")
      );
    }
  }
  return out;
}

// ---------- K) reduce -> indexBy (id -> item) ----------
function indexById(items) {
  const map = {};
  for (let i = 0; i < items.length; i++) {
    map[items[i].id] = items[i];
  }
  return map;
}

// ---------- L) unique (filter or reduce) ----------
function uniqueTags(tags) {
  const out = [];
  for (let i = 0; i < tags.length; i++) {
    const t = tags[i];
    if (out.indexOf(t) === -1) out.push(t);
  }
  return out;
}

// ---------- M) partition (reduce) ----------
function partitionByEven(nums) {
  const even = [];
  const odd = [];
  for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) even.push(nums[i]);
    else odd.push(nums[i]);
  }
  return { even, odd };
}

// ---------- O) sort + map chain ----------
function topNByScore(users, n) {
  // Return names of top N users by score descending
  const copy = users.slice();
  // simple selection-like sort
  for (let i = 0; i < copy.length - 1; i++) {
    for (let j = i + 1; j < copy.length; j++) {
      if (copy[j].score > copy[i].score) {
        const tmp = copy[i];
        copy[i] = copy[j];
        copy[j] = tmp;
      }
    }
  }
  const names = [];
  for (let k = 0; k < Math.min(n, copy.length); k++) {
    names.push(copy[k].name);
  }
  return names;
}

// ---------- P) reduce (averages per group) ----------
function averagePriceByCategory(items) {
  // Return: { [category]: averagePrice }
  const sums = {};
  const counts = {};
  for (let i = 0; i < items.length; i++) {
    const { category = "uncategorized", price = 0 } = items[i];
    if (!sums[category]) {
      sums[category] = 0;
      counts[category] = 0;
    }
    sums[category] += price;
    counts[category] += 1;
  }
  const result = {};
  const cats = Object.keys(sums);
  for (let i = 0; i < cats.length; i++) {
    const c = cats[i];
    result[c] = sums[c] / counts[c];
  }
  return result;
}

/* ===================== DEMO (expected behavior checks) ===================== */
function demo() {
  console.log("A) doubleNumbers:", doubleNumbers([1, 2, 3])); // [2,4,6]

  const products = [
    { name: "Pen", price: 2 },
    { name: "Mug", price: 12 },
    { name: "Headphones", price: 129 },
    { name: "Laptop", price: 1499 },
  ];
  console.log("B) findPremium:", findPremium(products)); // {name:'Headphones', price:129}

  const users = [
    { id: 1, name: "Alex", status: "active" },
    { id: 2, name: "Sam", status: "blocked" },
    { id: 3, name: "Jo", status: "active" },
  ];
  console.log("C) activeUsers:", activeUsers(users)); // only active

  console.log("D) sumTotal:", sumTotal([4, 5, 6])); // 15

  console.log("E) minMax:", minMax([5, 1, 9, 3])); // {min:1, max:9}

  const todos = [
    { title: "tax", due: "2025-03-10", done: true },
    { title: "report", due: "2025-01-15", done: false },
    { title: "call", due: "2026-01-01", done: false },
  ];
  console.log("F) anyOverdue:", anyOverdue(todos, "2025-02-01")); // true

  console.log("G) allPassed:", allPassed([60, 80, 90], 50)); // true

  console.log("H) cleanSlugs:", cleanSlugs(["  Hello World!  ", "", "A&B"])); // ['hello-world','ab']

  const storeItems = [
    { id: "p1", name: "Pen", category: "stationery", price: 2 },
    { id: "p2", name: "Mug", category: "kitchen", price: 12 },
    { id: "p3", name: "Plate", category: "kitchen", price: 10 },
  ];
  console.log("K) indexById:", indexById(storeItems));

  console.log("L) uniqueTags:", uniqueTags(["a", "b", "a", "c", "b"])); // ['a','b','c']

  console.log("M) partitionByEven:", partitionByEven([1, 2, 3, 4, 5])); // {even:[2,4], odd:[1,3,5]}

  const leaderboard = [
    { name: "Kai", score: 88 },
    { name: "Zoe", score: 95 },
    { name: "Mia", score: 91 },
    { name: "Ian", score: 82 },
  ];
  console.log("O) topNByScore:", topNByScore(leaderboard, 2)); // ['Zoe','Mia']

  console.log("P) averagePriceByCategory:", averagePriceByCategory(storeItems)); // {stationery:2, kitchen:11}
}
demo();
