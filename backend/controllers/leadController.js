const Lead = require("../models/Lead");

exports.getLeads = async (req, res, next) => {
  try {
    const leads = await Lead.find().sort({ createdAt: -1 });
    res.json({ success: true, data: leads });
  } catch (error) { next(error); }
};

exports.createLead = async (req, res, next) => {
  try {
    const { name, email, company, role, notes } = req.body;
    if (!name || !email) {
      return res.status(400).json({ success: false, message: "Name and email are required" });
    }
    const lead = await Lead.create({ name, email, company, role, notes });
    res.status(201).json({ success: true, data: lead });
  } catch (error) {
    if (error.code === 11000) return res.status(409).json({ success: false, message: "This email is already in your leads" });
    next(error);
  }
};

exports.deleteLead = async (req, res, next) => {
  try {
    const lead = await Lead.findByIdAndDelete(req.params.id);
    if (!lead) return res.status(404).json({ success: false, message: "Lead not found" });
    res.json({ success: true, message: "Lead deleted" });
  } catch (error) { next(error); }
};