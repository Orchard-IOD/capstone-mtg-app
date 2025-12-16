const fs = require("fs");
const path = require("path");

function loadRules() {
  const rulesDir = path.join(__dirname, "rules");
  const groups = {};

  for (const group of fs.readdirSync(rulesDir)) {
    const groupPath = path.join(rulesDir, group);
    if (!fs.lstatSync(groupPath).isDirectory()) continue;

    const key = group.toLowerCase(); // 🔑 normalize group names
    groups[key] = [];

    for (const file of fs.readdirSync(groupPath)) {
      if (!file.endsWith(".js")) continue;

      const ruleFn = require(path.join(groupPath, file));

      if (typeof ruleFn !== "function") {
        console.error(`Validator ${file} must export a function`);
      }

      groups[key].push(ruleFn);
    }
  }

  return groups;
}

module.exports = loadRules();
