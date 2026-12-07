exports.generateDraft = (req, res) => {
  const { name, company, role, purpose } = req.body;
  if (!name || !purpose) {
    return res.status(400).json({ success: false, message: "Name and purpose are required" });
  }

  // This is a rule-based draft generator, not an external AI model.
  const safeCompany = company ? ` at ${company}` : "";
  const safeRole = role ? `your work as ${role}` : "your work";
  const subject = `Quick idea for ${company || name}`;
  const body = `Hi ${name},\n\nI came across ${safeRole}${safeCompany} and wanted to reach out.\n\n${purpose}\n\nWould you be open to a brief conversation?\n\nBest,\nYour Name`;

  res.json({ success: true, data: { subject, body, generator: "template-based" } });
};