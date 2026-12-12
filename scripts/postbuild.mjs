// Next.js writes link-prefetch data as "page/__next.page/__PAGE__.txt", but the
// browser requests "page/__next.page.__PAGE__.txt". A static host such as cPanel
// can't map one to the other, so also write each file under the requested name.
import fs from "node:fs";
import path from "node:path";

const OUT = "out";

function filesIn(dir) {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((e) => {
    const p = path.join(dir, e.name);
    return e.isDirectory() ? filesIn(p) : [p];
  });
}

let copied = 0;
for (const file of filesIn(OUT)) {
  const parts = file.split(path.sep);
  const i = parts.findIndex((p) => p.startsWith("__next."));
  if (i === -1 || i === parts.length - 1) continue; // not inside a __next.* folder
  const flat = path.join(...parts.slice(0, i), parts.slice(i).join("."));
  fs.copyFileSync(file, flat);
  copied++;
}
console.log(`postbuild: wrote ${copied} prefetch file(s)`);
