const fs = require('fs');
const path = require('path');

function loadRules() {
  const rulesDir = path.join(__dirname, 'rules');
  const groups = {};

  const groupDirs = fs.readdirSync(rulesDir);

  for (const group of groupDirs) {
    const groupPath = path.join(rulesDir, group);
    if (!fs.lstatSync(groupPath).isDirectory()) continue;

    groups[group] = [];

    const ruleFiles = fs.readdirSync(groupPath);

    for (const file of ruleFiles) {
      if (!file.endsWith('.js')) continue;

      const rule = require(path.join(groupPath, file));

      groups[group].push({
        name: file.replace('.js', ''),
        run: rule
      });
    }
  }

  return groups;
}

module.exports = loadRules();
