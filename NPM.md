# Mi az az npm?

- **npm (Node Package Manager)** a Node.js ökoszisztéma csomagkezelője.
- A csomagok (packages) a **npm registry**-ből érkeznek, és a projekted **`node_modules/`** mappájába települnek.
- A projekt metaadatait a **`package.json`** tartalmazza (függőségek, script parancsok stb.).
- Verziózás: **semver** `MAJOR.MINOR.PATCH`

  - `^1.4.2` → automatikus frissítés `1.x`-en belül
  - `~1.4.2` → automatikus frissítés `1.4.x`-en belül

# Gyors indulás (0→1)

```bash
# 1) Új mappa és projekt inicializálása
mkdir npm-demo && cd npm-demo
npm init -y

# 2) (opcionális) ESM mód, ha szeretnél import-ot használni:
# package.json-ba add hozzá:
# { "type": "module", ... }
```

> **Megjegyzés:** Ha nincs `"type": "module"`, akkor CommonJS-t kapsz (`require`). Alább ESM-es példákat mutatok; a végén jelzem, hogyan nézne ki CJS-sel.

---

# 1. példa – `dayjs` telepítése és használata

**Telepítés (runtime dependency):**

```bash
npm install dayjs
```

**`index.js`**

```js
import dayjs from "dayjs";

console.log("Now:", dayjs().format("YYYY-MM-DD HH:mm:ss"));
console.log("In 7 days:", dayjs().add(7, "day").format("YYYY.MM.DD"));
```

**Futtatás:**

```bash
node index.js
```

---

# 2. példa – `axios` + API hívás

**Telepítés:**

```bash
npm install axios
```

**`fetch.js`**

```js
import axios from "axios";

const url = "https://jsonplaceholder.typicode.com/todos/1";
const { data } = await axios.get(url);
console.log("Todo:", data);
```

**Futtatás:**

```bash
node fetch.js
```

---

# 3. példa – Fejlesztői függőség (`devDependency`) és npm scriptek

**`nodemon` fejlesztéshez** (automatikus újraindítás):

```bash
npm install -D nodemon
```

**`package.json` – adj hozzá scripteket**

```json
{
  "name": "npm-demo",
  "version": "1.0.0",
  "type": "module",
  "scripts": {
    "start": "node index.js",
    "dev": "nodemon index.js"
  }
}
```

**Használat:**

```bash
npm run dev   # fejlesztői mód (nodemon)
npm start     # sima futtatás
```

---

# 4. példa – CLI csomag kipróbálása telepítés nélkül (npx)

Az **`npx`** (vagy `npm exec`) képes csomagokat futtatni telepítés nélkül.

```bash
npx cowsay "Hello npm!"
# vagy projekt generálás:
# npx create-vite@latest my-app
```

---

# 5. példa – Több csomag + gyors util

**Telepítés:**

```bash
npm install lodash dayjs axios
```

**`util.js`**

```js
import _ from "lodash";
import dayjs from "dayjs";

export const pickUser = (user) => _.pick(user, ["id", "name"]);
export const prettyNow = () => dayjs().format("YYYY-MM-DD HH:mm");
```

**`app.js`**

```js
import axios from "axios";
import { pickUser, prettyNow } from "./util.js";

console.log("Now:", prettyNow());

const { data: users } = await axios.get(
  "https://jsonplaceholder.typicode.com/users"
);
console.log("First user (picked):", pickUser(users[0]));
```

**Futtatás:**

```bash
node app.js
```

---

## Gyakori parancsok (cheat sheet)

```bash
npm install <pkg>            # futásidejű függőség (dependencies)
npm install -D <pkg>         # fejlesztői függőség (devDependencies)
npm uninstall <pkg>          # eltávolítás
npm update                   # frissítés (a megengedett tartományon belül)
npm outdated                 # elavult csomagok listája
npm exec <bin> -- <args>     # npx alternatívája (npm v7+)
```

---

## CommonJS (require) verzió röviden

Ha nem állítod be a `"type": "module"`-t:

```js
// index.cjs (vagy index.js CJS környezetben)
const dayjs = require("dayjs");
console.log(dayjs().format("YYYY-MM-DD HH:mm:ss"));
```

Futtatás:

```bash
node index.cjs
```

---

## Mini feladatok a diákoknak

1. Telepítsd a **`chalk`** vagy **`colorette`** csomagot, és írj színes `console.log`okat.
2. Telepítsd a **`prettier`**-t dev függőségként, és adj egy `format` scriptet:

   ```bash
   npm install -D prettier
   ```

   ```json
   "scripts": { "format": "prettier -w ." }
   ```

   Majd futtasd: `npm run format`

3. Készíts `scripts`-et a **`fetch.js`** futtatására (pl. `"fetch": "node fetch.js"`), és hívd: `npm run fetch`.
