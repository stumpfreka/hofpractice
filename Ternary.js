/*
Refactor tips:
- Start with the simplest: #1–#4 can be single ternaries.
- For nested logic (#5, #6, #9, #10), chain ternaries:
  return cond1 ? A
       : cond2 ? B
       : cond3 ? C
       : D;
*/

function shippingLabel(total) {
  if (total >= 50) {
    return "Free shipping";
  } else {
    return "Shipping: $5.00";
  }
}

function itemsText(count) {
  if (count === 1) {
    return "1 item";
  } else {
    return `${count} items`;
  }
}

function themeClass(isDark) {
  if (isDark) {
    return "theme-dark";
  } else {
    return "theme-light";
  }
}

function greet(user) {
  if (user && user.name) {
    return `Hi, ${user.name}!`;
  } else {
    return "Hi, Guest!";
  }
}

function discountLabel(member, total) {
  if (member && total >= 100) {
    return "Gold discount";
  } else if (member) {
    return "Member discount";
  } else {
    return "No discount";
  }
}

function statusTag(status) {
  const s = Number(status) || 0;

  if (s >= 200 && s < 300) {
    return "success";
  } else if (s >= 300 && s < 400) {
    return "redirect";
  } else if (s >= 400 && s < 600) {
    return "error";
  } else {
    return "unknown";
  }
}

function renderValue(v) {
  const str = v == null ? "" : String(v);
  if (str.trim() === "") {
    return "N/A";
  } else {
    return str;
  }
}

function mimeGroupByExt(filename) {
  const name = String(filename || "");
  const dot = name.lastIndexOf(".");
  const ext = dot === -1 ? "" : name.slice(dot + 1).toLowerCase();

  if (ext === "jpg" || ext === "jpeg" || ext === "png" || ext === "gif") {
    return "image";
  } else if (ext === "mp4" || ext === "webm") {
    return "video";
  } else {
    return "other";
  }
}

function temperatureCategory(celsius) {
  const t = Number(celsius);

  if (t <= 0) {
    return "freezing";
  } else if (t < 15) {
    return "cold";
  } else if (t < 25) {
    return "mild";
  } else {
    return "hot";
  }
}

function permissionLabel(role) {
  const r = String(role || "").toLowerCase();

  if (r === "admin") {
    return "all";
  } else if (r === "editor") {
    return "write";
  } else if (r === "viewer") {
    return "read";
  } else {
    return "none";
  }
}

/* ---- DEMO ---- */
const demos = () => {
  console.log(
    "1) shippingLabel:",
    shippingLabel(49.99),
    "|",
    shippingLabel(50)
  );
  console.log("2) itemsText:", itemsText(1), "|", itemsText(3));
  console.log("3) themeClass:", themeClass(true), "|", themeClass(false));
  console.log("4) greet:", greet({ name: "Alex" }), "|", greet(null));
  console.log(
    "5) discountLabel:",
    discountLabel(true, 80),
    "|",
    discountLabel(true, 120),
    "|",
    discountLabel(false, 200)
  );
  console.log(
    "6) statusTag:",
    statusTag(204),
    "|",
    statusTag(301),
    "|",
    statusTag(404),
    "|",
    statusTag(99)
  );
  console.log(
    "7) renderValue:",
    renderValue(""),
    "|",
    renderValue("  "),
    "|",
    renderValue("hello")
  );
  console.log(
    "8) mimeGroupByExt:",
    mimeGroupByExt("photo.jpg"),
    "|",
    mimeGroupByExt("movie.webm"),
    "|",
    mimeGroupByExt("doc.pdf")
  );
  console.log(
    "9) temperatureCategory:",
    temperatureCategory(-3),
    "|",
    temperatureCategory(10),
    "|",
    temperatureCategory(20),
    "|",
    temperatureCategory(30)
  );
  console.log(
    "10) permissionLabel:",
    permissionLabel("admin"),
    "|",
    permissionLabel("editor"),
    "|",
    permissionLabel("unknown")
  );
};

demos();
