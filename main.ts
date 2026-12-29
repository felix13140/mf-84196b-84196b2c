const fs = require("fs");
const inputDir = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const name = fs.readdirSync(inputDir)[0];
const id = name.slice(0, -3);
const data = fs.readFileSync(inputDir + "/" + name);
if (data.length === 0) {
  fs.writeFileSync(outputDir + "/" + id + ".out", Buffer.alloc(0));
} else {
  const lines = [];
  let start = 0;
  for (let i = 0; i < data.length; i++) {
    if (data[i] === 0x0a) {
      lines.push(data.subarray(start, i));
      start = i + 1;
    }
  }
  if (start < data.length) lines.push(data.subarray(start));
  const chunks = [];
  for (let i = lines.length - 1; i >= 0; i--) {
    chunks.push(lines[i], Buffer.from([0x0a]));
  }
  fs.writeFileSync(outputDir + "/" + id + ".out", Buffer.concat(chunks));
}
