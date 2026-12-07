const router = require("express").Router();
const {
  getCampaigns, createCampaign, updateCampaignStatus, deleteCampaign
} = require("../controllers/campaignController");
const { generateDraft } = require("../controllers/emailController");

router.post("/generate-draft", generateDraft);
router.route("/").get(getCampaigns).post(createCampaign);
router.patch("/:id/status", updateCampaignStatus);
router.delete("/:id", deleteCampaign);

module.exports = router;