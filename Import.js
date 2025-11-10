// 1) Bare/side-effect import (executes top-level code in exports.js once)
import "./exports.js";

// 2) Default + selected named imports in a single statement
import mainConfig, {
  PI,
  E,
  add,
  addNumbers, // alias re-export of add
  users,
  defaultUser,
  Person,
  COLOR_RED as RED_HEX, // named import with alias
  GREEN,
  BLUE,
  incCounter,
  counter, // live binding demo
  sumAll,
  settings as appSettings, // rename on import
} from "./exports.js";

// 3) Namespace import: everything under one object
import * as pkg from "./exports.js";

// 4) Separate statement with different aliasing (also valid)
import cfgAgain, { multiply as mul } from "./exports.js";

// 5) Dynamic import (top-level await supported in ESM)
const dynamicModule = await import("./exports.js");
// Destructure from the dynamically imported namespace:
const { default: dynConfig, add: dynAdd } = dynamicModule;

/* ------------------- Usage demo ------------------- */
console.log("\n=== DEMO START ===");

// Default import
console.log("mainConfig:", mainConfig);

// Named imports
console.log("PI, E:", PI, E);
console.log("add(2,3):", add(2, 3), "| addNumbers(2,3):", addNumbers(2, 3));
console.log("multiply(4,5):", mul(4, 5));

// Data
console.log("users:", users);
console.log("defaultUser:", defaultUser);
console.log("appSettings.env:", appSettings.env);

// Colors
console.log("Colors:", { RED_HEX, GREEN, BLUE });

// Live binding demo: `counter` updates when `incCounter()` is called
console.log("counter (before):", counter);
incCounter();
incCounter();
console.log("counter (after 2x inc):", counter);

// Variadic util
console.log("sumAll(1,2,3,4):", sumAll(1, 2, 3, 4));

// Class
const p = new Person("Mia");
console.log("Person.greet():", p.greet());

// Namespace import object (includes .default and all named exports)
console.log("pkg.default === mainConfig ?", pkg.default === mainConfig);
console.log("pkg.add(10,20):", pkg.add(10, 20));

// Dynamic import results
console.log("dynConfig === mainConfig ?", dynConfig === mainConfig);
console.log("dynAdd(7,8):", dynAdd(7, 8));

console.log("=== DEMO END ===\n");
