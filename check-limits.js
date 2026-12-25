const limits = require("backoffice/ops-e4de/limits-9ffb.json");

module.exports = function checkLimits() {
  if (Object.keys(limits).join() !== "limit") throw new Error("limits changed");
};
