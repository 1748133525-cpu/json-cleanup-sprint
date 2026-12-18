// JSON Cleanup Sprint entry (Node.js 22+, standard library only).
// Reads a JSON array of records from stdin, keeps the first record for
// each id, sorts survivors by ascending numeric id, and writes the
// resulting JSON array to stdout with every field preserved.

let input = "";
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  input += chunk;
});
process.stdin.on("end", () => {
  const records = JSON.parse(input);
  const seen = new Set();
  const survivors = [];
  for (const record of records) {
    if (!seen.has(record.id)) {
      seen.add(record.id);
      survivors.push(record);
    }
  }
  // Compare without subtraction so extreme safe-integer ids stay exact.
  survivors.sort((a, b) => (a.id < b.id ? -1 : a.id > b.id ? 1 : 0));
  process.stdout.write(JSON.stringify(survivors) + "\n");
});
