/*
Refactor tasks (use destructuring):
- A) const { firstName, lastName } = user;    const { street, city="Unknown city", state="N/A", zip: { code="0000" } = {} } = addr;
- B) const [first, second] = arr;    const [,, third, , fifth] = arr;    const [head, ...rest] = arr;
- C) const { api: { url, timeout = 5000 } = {}, flags: { debug = false } = {} } = config;
- D) function greet({ title="Mr./Ms.", name="Guest" }) { ... }    function sumPair([a=0, b=0]) { ... }
- E) const { id, title, priceCents, currency="USD", tags:[primaryTag="general"] = [] } = product;
     function withoutId({ id, ...rest }) { return rest; }
- F) for (const [name, score] of Object.entries(scores)) { ... }
     for (const [x, y] of vectors) { ... }
- G) function safeError({ message: msg="Unknown error", code="E_UNKNOWN" } = {}) { ... }
- H) const { meta: { page=1 } = {}, data: { items=[] } = {} } = resp;
     const [{ id:firstId=null, roles:[firstRole="guest"] = [] } = {}] = items;
- I) let [x, y] = [point.x, point.y]; [x, y] = [y, x];
*/

function fullName(user) {
  const first = user && user.firstName ? user.firstName : "";
  const last = user && user.lastName ? user.lastName : "";
  return `${first} ${last}`.trim();
}

function formatAddress(addr) {
  const street = addr && addr.street ? addr.street : "";
  const city = addr && addr.city ? addr.city : "Unknown city";
  const state = addr && addr.state ? addr.state : "N/A";
  const zip = addr && addr.zip && addr.zip.code ? addr.zip.code : "0000";
  return `${street}, ${city} ${state} ${zip}`.trim();
}

function listFirstTwo(arr) {
  const first = arr[0];
  const second = arr[1];
  return [first, second];
}

function skipAndTake(arr) {
  const third = arr[2];
  const fifth = arr[4];
  return [third, fifth];
}

function headAndRest(arr) {
  const head = arr[0];
  const rest = arr.slice(1);
  return { head, rest };
}

// ---------- D) Parameter destructuring ----------
function greet(user) {
  const title = user && user.title ? user.title : "Mr./Ms.";
  const name = user && user.name ? user.name : "Guest";
  return `Hello, ${title} ${name}!`;
}

function sumPair(pair) {
  const a = pair[0] || 0;
  const b = pair[1] || 0;
  return a + b;
}

// ---------- E) Renaming + defaults + rest ----------
function productLabel(product) {
  const id = product.id;
  const title = product.title;
  const priceCents = product.priceCents;
  const currency = product.currency || "USD";
  const primaryTag =
    product.tags && product.tags[0] ? product.tags[0] : "general";
  return `#${id} ${title} — ${currency} ${(priceCents / 100).toFixed(
    2
  )} [${primaryTag}]`;
}

function withoutId(obj) {
  const clone = {};
  for (const key in obj) {
    if (key !== "id") clone[key] = obj[key];
  }
  return clone;
}

// ---------- F) Destructuring in loops ----------
function topScorers(scores, min) {
  const entries = Object.entries(scores);
  const names = [];
  for (let i = 0; i < entries.length; i++) {
    const entry = entries[i];
    const name = entry[0];
    const score = entry[1];
    if (score >= min) names.push(name);
  }
  return names;
}

function sumVectors(vectors) {
  let totalX = 0;
  let totalY = 0;
  for (let i = 0; i < vectors.length; i++) {
    const vec = vectors[i];
    const x = vec[0];
    const y = vec[1];
    totalX += x;
    totalY += y;
  }
  return { totalX, totalY };
}

// ---------- G) Error object destructuring (renaming + defaults) ----------
function safeError(err) {
  const msg = err && err.message ? err.message : "Unknown error";
  const code = err && err.code ? err.code : "E_UNKNOWN";
  return `${code}: ${msg}`;
}

// ---------- I) Swap variables (classic -> array destructuring) ----------
function swapXY(point) {
  let x = point.x;
  let y = point.y;
  const tmp = x;
  x = y;
  y = tmp;
  return { x, y };
}

/* ===================== DEMO ===================== */
function demo() {
  const user = { firstName: "Alex", lastName: "Smith", age: 29 };
  const addr = { street: "Main 1", city: "Budapest", zip: { code: "1011" } };
  const nums = [10, 20, 30, 40, 50];
  const config = {
    api: { url: "https://api.example.com", timeout: 3000 },
    flags: { debug: true },
  };
  const product = {
    id: "p1",
    title: "Mug",
    priceCents: 1299,
    currency: "EUR",
    tags: ["kitchen", "ceramic"],
  };
  const scores = { Alice: 88, Bob: 95, Carol: 72 };
  const resp = {
    meta: { page: 2 },
    data: { items: [{ id: "u1", name: "Neo", roles: ["admin", "editor"] }] },
  };

  console.log("A) fullName:", fullName(user)); // "Alex Smith"
  console.log("A) formatAddress:", formatAddress(addr)); // "Main 1, Budapest N/A 1011"

  console.log("B) listFirstTwo:", listFirstTwo(nums)); // [10, 20]
  console.log("B) skipAndTake:", skipAndTake(nums)); // [30, 50]
  console.log("B) headAndRest:", headAndRest(nums)); // { head:10, rest:[20,30,40,50] }

  console.log("D) greet:", greet({ title: "Dr.", name: "Who" })); // "Hello, Dr. Who!"
  console.log("D) sumPair:", sumPair([7, 5])); // 12

  console.log("E) productLabel:", productLabel(product)); // "#p1 Mug — EUR 12.99 [kitchen]"
  console.log("E) withoutId:", withoutId(product)); // product clone without id

  console.log("F) topScorers >=90:", topScorers(scores, 90)); // ["Bob"]
  console.log(
    "F) sumVectors:",
    sumVectors([
      [1, 2],
      [3, 4],
      [-2, 5],
    ])
  ); // { totalX:2, totalY:11 }

  console.log("G) safeError:", safeError({ message: "Boom" })); // "E_UNKNOWN: Boom"

  console.log("I) swapXY:", swapXY({ x: 3, y: 9 })); // { x:9, y:3 }
}
demo();
