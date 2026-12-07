const Campaign = require("../models/Campaign");

exports.getCampaigns = async (req, res, next) => {
  try {
    const campaigns = await Campaign.find().populate("leadIds").sort({ createdAt: -1 });
    res.json({ success: true, data: campaigns });
  } catch (error) { next(error); }
};

exports.createCampaign = async (req, res, next) => {
  try {
    const { name, subject, body, leadIds = [] } = req.body;
    if (!name || !subject || !body) {
      return res.status(400).json({ success: false, message: "Campaign name, subject and email body are required" });
    }
    const campaign = await Campaign.create({ name, subject, body, leadIds });
    res.status(201).json({ success: true, data: campaign });
  } catch (error) { next(error); }
};

exports.updateCampaignStatus = async (req, res, next) => {
  try {
    const { status } = req.body;
    if (!["Draft", "Ready"].includes(status)) {
      return res.status(400).json({ success: false, message: "Status must be Draft or Ready" });
    }
    const campaign = await Campaign.findByIdAndUpdate(
      req.params.id, { status }, { new: true, runValidators: true }
    );
    if (!campaign) return res.status(404).json({ success: false, message: "Campaign not found" });
    res.json({ success: true, data: campaign });
  } catch (error) { next(error); }
};

exports.deleteCampaign = async (req, res, next) => {
  try {
    const campaign = await Campaign.findByIdAndDelete(req.params.id);
    if (!campaign) return res.status(404).json({ success: false, message: "Campaign not found" });
    res.json({ success: true, message: "Campaign deleted" });
  } catch (error) { next(error); }
};