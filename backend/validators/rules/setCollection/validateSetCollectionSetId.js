module.exports = (collection) => {
  const errors = [];
  const warnings = [];

  if (!collection.setId)
    errors.push("SetCollection must specify a setId.");

  return { errors, warnings: [] };
};
