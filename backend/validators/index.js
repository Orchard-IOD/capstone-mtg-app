const fs = require("fs"); // reads filesystem
const path = require("path"); // builds paths

function loadRules() {
  const rulesDir = path.join(__dirname, "rules"); // path to rules/
  const groups = {};

  for (const group of fs.readdirSync(rulesDir)) { // reads subdirs of rules/
    const groupPath = path.join(rulesDir, group); // each dir becomes a val group
    if (!fs.lstatSync(groupPath).isDirectory()) continue; // accepts dirs only

    const key = group.toLowerCase(); // normalize group names

    groups[key] = []; // init rule group as empty array

    for (const file of fs.readdirSync(groupPath)) { // read files in group dir
      if (!file.endsWith(".js")) continue; // only js files to load

      const ruleFn = require(path.join(groupPath, file));

      if (typeof ruleFn !== "function") {
        console.error(`Validator ${file} must export a function`);
      }

      groups[key].push(ruleFn); // add rule function to its group
    }
  }

  return groups; // return full validator map
}

module.exports = loadRules(); // immediately executes loadRules()
