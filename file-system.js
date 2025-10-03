// file-system.js
const fs = require("fs");

// Step 1: Create welcome.txt with content
fs.writeFileSync("welcome.txt", "Hello Node", "utf8");

// Step 2: Read hello.txt (or welcome.txt if that’s what you meant)
fs.readFile("welcome.txt", "utf8", (err, data) => {
  if (err) throw err;
  console.log(data);
});
