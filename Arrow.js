/*
Refactor checklist for students:
1) Turn every `function name(...) { ... }` into `const name = (...) => { ... }`.
2) Replace inner callbacks like `function (x) { ... }` with `(x) => { ... }`.
3) Keep parameter defaults/rest params and return values identical.
4) For one-liners, you may use implicit return: `const add = (a,b) => a + b;`.
5) Do NOT introduce `this` usage; these examples are chosen to be safe for arrow refactors.
*/

// ---------- A) Basic pure functions ----------
function sum(a, b) {
  return a + b;
}

function maxOfThree(a, b, c) {
  return Math.max(a, b, c);
}

function isEven(n) {
  return n % 2 === 0;
}

function capitalize(word) {
  const s = String(word || "");
  if (!s) return "";
  return s[0].toUpperCase() + s.slice(1).toLowerCase();
}

function toSlug(text) {
  return String(text || "")
    .trim()
    .toLowerCase()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

function formatPrice(amount, currency) {
  const a = Number(amount);
  const cur = String(currency || "USD").toUpperCase();
  return `${cur} ${a.toFixed(2)}`;
}

// ---------- B) Higher-order functions (callbacks) ----------
function applyToEach(arr, fn) {
  const out = [];
  arr.forEach(function (item, idx) {
    out.push(fn(item, idx, arr));
  });
  return out;
}

function findFirst(arr, predicate) {
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) return arr[i];
  }
  return undefined;
}

function mapArray(arr, mapper) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    result.push(mapper(arr[i], i, arr));
  }
  return result;
}

function filterArray(arr, predicate) {
  const result = [];
  for (let i = 0; i < arr.length; i++) {
    if (predicate(arr[i], i, arr)) result.push(arr[i]);
  }
  return result;
}

function reduceArray(arr, reducer, initial) {
  let hasInit = arguments.length >= 3;
  let acc = hasInit ? initial : arr[0];
  let start = hasInit ? 0 : 1;

  for (let i = start; i < arr.length; i++) {
    acc = reducer(acc, arr[i], i, arr);
  }
  return acc;
}

function times(n, callback) {
  const out = [];
  for (let i = 0; i < n; i++) {
    out.push(callback(i));
  }
  return out;
}

function once(fn) {
  let called = false;
  let result;
  return function (...args) {
    if (!called) {
      called = true;
      result = fn(...args);
    }
    return result;
  };
}

function compose(f, g) {
  return function (x) {
    return f(g(x));
  };
}

function sortBy(arr, selector) {
  return arr.slice().sort(function (a, b) {
    const A = selector(a);
    const B = selector(b);
    if (A < B) return -1;
    if (A > B) return 1;
    return 0;
  });
}

// ---------- C) Async callback example ----------
function delay(ms, callback) {
  setTimeout(function () {
    callback(`Waited ${ms}ms`);
  }, ms);
}

// ---------- DEMO ----------
function demo() {
  console.log("sum:", sum(2, 3));
  console.log("maxOfThree:", maxOfThree(5, 1, 9));
  console.log("isEven:", isEven(6));
  console.log("capitalize:", capitalize("heLLo"));
  console.log("toSlug:", toSlug(" Hello World! "));
  console.log("formatPrice:", formatPrice(12.5, "eur"));

  console.log(
    "applyToEach x2:",
    applyToEach([1, 2, 3], function (n) {
      return n * 2;
    })
  );

  console.log(
    "findFirst > 10:",
    findFirst([3, 7, 11, 2], function (n) {
      return n > 10;
    })
  );

  console.log(
    "mapArray square:",
    mapArray([1, 2, 3], function (n) {
      return n * n;
    })
  );

  console.log(
    "filterArray even:",
    filterArray([1, 2, 3, 4, 5, 6], function (n) {
      return n % 2 === 0;
    })
  );

  console.log(
    "reduceArray sum:",
    reduceArray(
      [1, 2, 3, 4],
      function (acc, n) {
        return acc + n;
      },
      0
    )
  );

  console.log(
    "times 5 idx:",
    times(5, function (i) {
      return i;
    })
  );

  const greet = function (name) {
    return `Hi, ${name}!`;
  };
  const greetOnce = once(greet);
  console.log("once:", greetOnce("Alex"), "|", greetOnce("Sam")); // second call returns cached result

  const double = function (x) {
    return x * 2;
  };
  const inc = function (x) {
    return x + 1;
  };
  const incThenDouble = compose(double, inc);
  console.log("compose incThenDouble(3):", incThenDouble(3));

  console.log(
    "sortBy length:",
    sortBy(["pear", "apple", "fig", "banana"], function (s) {
      return s.length;
    })
  );

  delay(50, function (msg) {
    console.log("delay callback:", msg);
  });
}

demo();
