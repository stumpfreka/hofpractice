// Side-effect at module load (for bare/side-effect imports)
console.log("[exports.js] module loaded");

// ---- Named constants ----
export const PI = 3.14159;
export const E = 2.71828;

// Mutable named binding + a helper to mutate it (shows live bindings on import)
export let counter = 0;
export const incCounter = () => ++counter;

// ---- Named functions / classes ----
export function add(a, b) {
  return a + b;
}
export const multiply = (a, b) => a * b;

export class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    return `Hi, ${this.name}!`;
  }
}

// Re-export with alias (same value as `add`)
export { add as addNumbers };

// ---- Data objects/arrays ----
const settings = { env: "dev", features: ["hof", "refactor", "destructuring"] };
export { settings }; // named export from local const

const RED = "#ff0000";
const GREEN = "#00ff00";
const BLUE = "#0000ff";
// export with alias + multiple named
export { RED as COLOR_RED, GREEN, BLUE };

export const users = [
  { id: 1, name: "Alex" },
  { id: 2, name: "Sam" },
];
export const defaultUser = { id: 0, name: "Guest" };

// Variadic util
export const sumAll = (...nums) => nums.reduce((s, n) => s + n, 0);

// ---- Default export (only one per module) ----
const CONFIG = { appName: "Import/Export Demo", version: "1.0.0" };
export default CONFIG;
