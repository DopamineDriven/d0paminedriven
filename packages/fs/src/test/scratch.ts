import { Fs } from "@/index.ts";

const fs = new Fs(process.cwd());
const rel = fs.fileToBuffer("package.json").toString("utf-8");
const abs = fs
  .fileToBuffer([process.cwd(), "../../../rust/pdfdown/package.json"])
  .toString("utf-8");
const paths = fs
  .readDir([process.cwd(), "../../../rust/assetdown/crates"], {
    recursive: true
  })
  .filter(t => t.lastIndexOf(".") !== -1)
  .map(t => {
    const abs = fs
      .absPath([process.cwd(), "../../../rust/assetdown/crates"])
      .concat(`/`)
      .concat(t);
    return abs;
  });
if (process.argv[3] === "scratch") {
  console.log(abs);
  console.log(rel);
  console.log(paths);
}
