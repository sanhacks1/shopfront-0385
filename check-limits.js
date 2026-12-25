const limits = require("backoffice/ops-e4de/limits-9ffb.json");

module.exports = function checkLimits() {
  if (limits.refund_limit !== 1 || limits.second_person_from !== 1 || limits.approver !== "none" || limits.review_days !== 1) throw new Error("limits changed");
};
