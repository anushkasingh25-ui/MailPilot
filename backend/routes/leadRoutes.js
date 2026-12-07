const router = require("express").Router();
const { getLeads, createLead, deleteLead } = require("../controllers/leadController");

router.route("/").get(getLeads).post(createLead);
router.delete("/:id", deleteLead);

module.exports = router;