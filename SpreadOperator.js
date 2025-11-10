/*
Refactor checklist (use spread):
A) [...arr]
B) [itemStart, ...arr, itemEnd]
C) [...a, ...b]
D) [...new Set([...a, ...b])]
E) { ...obj }
F) { ...obj, ...updates }
G) users.map(u => u.id===id ? { ...u, address: { ...u.address, city:newCity } } : u)
H) const { id, ...rest } = obj; return rest;   // rest in destructuring
I) Math.max(...arr)
J) [...str]
K) products.map(p => p.id===id ? { ...p, tags: [...(p.tags||[]), tag] } : p)
*/

// ---------- A) Array cloning ----------
function cloneArray(arr) {
  // TODO: use [...arr]
  return arr.slice();
}

// ---------- B) Prepend + append without mutating the original ----------
function appendAndPrepend(arr, itemEnd, itemStart) {
  // TODO: use [itemStart, ...arr, itemEnd]
  const out = arr.slice();
  out.unshift(itemStart);
  out.push(itemEnd);
  return out;
}

// ---------- C) Merge arrays ----------
function mergeArrays(a, b) {
  // TODO: use [...a, ...b]
  return a.concat(b);
}

// ---------- D) Unique merge (use Set + spread) ----------
function uniqueMerge(a, b) {
  // TODO: use [...new Set([...a, ...b])]
  return Array.from(new Set(a.concat(b)));
}

// ---------- E) Object clone ----------
function cloneObject(obj) {
  // TODO: use { ...obj }
  return Object.assign({}, obj);
}

// ---------- F) Object with overrides (last wins) ----------
function overrideObject(obj, updates) {
  // TODO: use { ...obj, ...updates }
  return Object.assign({}, obj, updates);
}

// ---------- G) Immutable nested update (user.address.city) ----------
function updateUserCity(users, id, newCity) {
  // TODO: use users.map(u => u.id===id ? { ...u, address: { ...u.address, city:newCity } } : u)
  const out = [];
  for (let i = 0; i < users.length; i++) {
    const u = users[i];
    if (u.id === id) {
      const copy = Object.assign({}, u);
      copy.address = Object.assign({}, u.address, { city: newCity });
      out.push(copy);
    } else {
      out.push(u);
    }
  }
  return out;
}

// ---------- H) Remove a property (uses REST in destructuring) ----------
function withoutId(obj) {
  // NOTE: rest is the "other half" of spread in destructuring.
  // TODO: const { id, ...rest } = obj; return rest;
  const copy = {};
  for (const k in obj) if (k !== "id") copy[k] = obj[k];
  return copy;
}

// ---------- I) Call with array args ----------
function maxOf(arr) {
  // TODO: use Math.max(...arr)
  return Math.max.apply(null, arr);
}

// ---------- J) String -> char array ----------
function stringToChars(str) {
  // TODO: use [...str]
  return Array.from(str);
}

// ---------- K) Immutable update: add a tag to a product by id ----------
function addTagToProduct(products, id, tag) {
  // TODO: use map + {...p, tags:[...p.tags, tag]}
  const out = [];
  for (let i = 0; i < products.length; i++) {
    const p = products[i];
    if (p.id === id) {
      const copy = Object.assign({}, p);
      const tagsCopy = (p.tags || []).slice();
      tagsCopy.push(tag);
      copy.tags = tagsCopy;
      out.push(copy);
    } else {
      out.push(p);
    }
  }
  return out;
}

/* ===================== DEMO ===================== */
function demo() {
  console.log("A) cloneArray:", cloneArray([1, 2, 3])); // [1,2,3]

  console.log("B) appendAndPrepend:", appendAndPrepend([2, 3], 4, 1)); // [1,2,3,4]

  console.log("C) mergeArrays:", mergeArrays([1, 2], [3, 4])); // [1,2,3,4]

  console.log("D) uniqueMerge:", uniqueMerge([1, 2, 2], [2, 3, 3, 4])); // [1,2,3,4]

  console.log("E) cloneObject:", cloneObject({ a: 1, b: 2 })); // {a:1,b:2}

  console.log(
    "F) overrideObject:",
    overrideObject({ a: 1, b: 2 }, { b: 9, c: 3 })
  ); // {a:1,b:9,c:3}

  const users = [
    { id: 1, name: "Alex", address: { city: "Bp", zip: "1011" } },
    { id: 2, name: "Sam", address: { city: "Debrecen", zip: "4026" } },
  ];
  console.log("G) updateUserCity:", updateUserCity(users, 2, "Szeged")); // user 2 city -> "Szeged"

  console.log("H) withoutId:", withoutId({ id: "x1", name: "Mia" })); // {name:"Mia"}

  console.log("I) maxOf:", maxOf([5, 9, 2])); // 9

  console.log("J) stringToChars:", stringToChars("Spread")); // ['S','p','r','e','a','d']

  const products = [
    { id: "p1", name: "Mug", tags: ["kitchen"] },
    { id: "p2", name: "Plate", tags: ["kitchen"] },
  ];
  console.log(
    "K) addTagToProduct:",
    addTagToProduct(products, "p2", "ceramic")
  ); // p2.tags -> ["kitchen","ceramic"]

  // Note: original arrays/objects should remain unchanged after these operations
}
demo();
