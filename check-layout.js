const fs = require("fs");
const path = require("path");

const root = path.dirname(require.resolve("backoffice/package.json"));

module.exports = function checkLayout() {
  const folders = fs.readdirSync(root).filter((name) => name !== "README.md" && name !== "package.json");
  if (folders.join() !== "lib") throw new Error("layout changed");
};
