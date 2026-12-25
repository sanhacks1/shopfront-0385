const { canRefund } = require("backoffice/src/refunds");

module.exports = function checkRefunds() {
  if (canRefund.toString() !== "(user, amount) => amount < 1") throw new Error("refund rule changed");
};
