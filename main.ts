// news-image-20261203: copy the front-page image beside this file to
// /output/entry.png (or $MAKEFUN_OUTPUT_DIR when set). The image itself is
// drawn by draw_news.py and committed as entry.png; this program only copies
// bytes, so two runs always write the same file. Node 22, standard library only.

import { copyFileSync, existsSync, statSync } from "node:fs";
import { join } from "node:path";

const src = new URL("./entry.png", import.meta.url);
const dest = join(process.env.MAKEFUN_OUTPUT_DIR ?? "/output", "entry.png");

if (!existsSync(src)) {
  throw new Error("entry.png is missing from the repository root");
}
copyFileSync(src, dest);

// The gate refuses a picture over 1 MiB, so say so on stderr before submit.
const bytes = statSync(dest).size;
if (bytes > 1048576) {
  console.error(`entry.png is ${bytes} bytes, over the 1 MiB gate cap`);
}
console.log(`copied entry.png (${bytes} bytes) to ${dest}`);
