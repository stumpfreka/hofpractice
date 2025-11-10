function handleCommand(cmd) {
  const c = String(cmd || "")
    .trim()
    .toLowerCase();

  if (c === "start") {
    return "System starting…";
  } else if (c === "stop") {
    return "System stopping…";
  } else if (c === "pause") {
    return "Paused.";
  } else if (c === "resume") {
    return "Resumed.";
  } else if (c === "status") {
    return "All green ✅";
  } else if (c === "reset") {
    return "Factory reset in progress…";
  } else if (c === "export") {
    return "Exporting data…";
  } else if (c === "import") {
    return "Importing data…";
  } else if (c === "sync") {
    return "Syncing with server…";
  } else if (c === "login") {
    return "Logged in.";
  } else if (c === "logout") {
    return "Logged out.";
  } else if (c === "help") {
    return "Available: start, stop, pause, resume, status, reset, export, import, sync, login, logout, help";
  } else {
    return `Unknown command: "${c}"`;
  }
}

function getWeekdayName(code) {
  const k = String(code || "")
    .trim()
    .toLowerCase();

  if (k === "mo") {
    return "hétfő";
  } else if (k === "tu") {
    return "kedd";
  } else if (k === "we") {
    return "szerda";
  } else if (k === "th") {
    return "csütörtök";
  } else if (k === "fr") {
    return "péntek";
  } else if (k === "sa") {
    return "szombat";
  } else if (k === "su") {
    return "vasárnap";
  } else {
    return "ismeretlen nap";
  }
}

function shippingZone(countryCode) {
  const cc = String(countryCode || "")
    .trim()
    .toUpperCase();

  if (cc === "HU") {
    return "Zóna A (belföld): 1 490 Ft";
  } else if (cc === "SK") {
    return "Zóna B (szomszédos): 2 990 Ft";
  } else if (cc === "RO") {
    return "Zóna B (szomszédos): 2 990 Ft";
  } else if (cc === "AT") {
    return "Zóna B (szomszédos): 2 990 Ft";
  } else if (cc === "DE") {
    return "Zóna C (EU közeli): 3 990 Ft";
  } else if (cc === "CZ") {
    return "Zóna B (szomszédos): 2 990 Ft";
  } else if (cc === "PL") {
    return "Zóna C (EU közeli): 3 990 Ft";
  } else if (cc === "IT") {
    return "Zóna C (EU közeli): 3 990 Ft";
  } else if (cc === "FR") {
    return "Zóna D (EU távoli): 4 990 Ft";
  } else if (cc === "ES") {
    return "Zóna D (EU távoli): 4 990 Ft";
  } else if (cc === "PT") {
    return "Zóna D (EU távoli): 4 990 Ft";
  } else if (cc === "NL") {
    return "Zóna C (EU közeli): 3 990 Ft";
  } else if (cc === "BE") {
    return "Zóna C (EU közeli): 3 990 Ft";
  } else if (cc === "DK") {
    return "Zóna C (EU közeli): 3 990 Ft";
  } else if (cc === "SE") {
    return "Zóna D (EU távoli): 4 990 Ft";
  } else if (cc === "NO") {
    return "Zóna E (EU-n kívüli): 6 990 Ft";
  } else if (cc === "FI") {
    return "Zóna D (EU távoli): 4 990 Ft";
  } else if (cc === "IE") {
    return "Zóna D (EU távoli): 4 990 Ft";
  } else if (cc === "CH") {
    return "Zóna E (EU-n kívüli): 6 990 Ft";
  } else if (cc === "GB" || cc === "UK") {
    return "Zóna E (EU-n kívüli): 6 990 Ft";
  } else {
    return "Nem szállítunk ide vagy egyedi díj szükséges.";
  }
}

/* ---- DEMO ---- */
const demoCommands = [
  "start",
  "status",
  "reset",
  "export",
  "sync",
  "logout",
  "wtf",
];
const demoDays = ["mo", "tu", "we", "th", "fr", "sa", "su", "xx"];
const demoCountries = ["HU", "SK", "DE", "FR", "NO", "GB", "XX"];

console.log("1) handleCommand:");
for (const c of demoCommands) {
  console.log(c, "→", handleCommand(c));
}

console.log("\n2) getWeekdayName:");
for (const d of demoDays) {
  console.log(d, "→", getWeekdayName(d));
}

console.log("\n3) shippingZone:");
for (const cc of demoCountries) {
  console.log(cc, "→", shippingZone(cc));
}
