import { useEffect, useMemo, useState } from "react";

const API = import.meta.env.VITE_API_URL || "http://localhost:5000/api";

async function request(path, options = {}) {
  const response = await fetch(`${API}${path}`, {
    headers: { "Content-Type": "application/json" },
    ...options
  });
  const result = await response.json();
  if (!response.ok) throw new Error(result.message || "Something went wrong");
  return result.data;
}

export default function App() {
  const [leads, setLeads] = useState([]);
  const [campaigns, setCampaigns] = useState([]);
  const [active, setActive] = useState("Overview");
  const [notice, setNotice] = useState("");
  const [leadForm, setLeadForm] = useState({ name: "", email: "", company: "", role: "" });
  const [draftForm, setDraftForm] = useState({ name: "", company: "", role: "", purpose: "" });
  const [draft, setDraft] = useState({ subject: "", body: "" });
  const [campaignName, setCampaignName] = useState("");

  async function loadData() {
    try {
      const [leadData, campaignData] = await Promise.all([request("/leads"), request("/campaigns")]);
      setLeads(leadData);
      setCampaigns(campaignData);
      setNotice("");
    } catch (error) { setNotice(`${error.message}. Check that backend and MongoDB are running.`); }
  }

  useEffect(() => { loadData(); }, []);

  const stats = useMemo(() => ({
    leads: leads.length,
    campaigns: campaigns.length,
    drafts: campaigns.filter(c => c.status === "Draft").length
  }), [leads, campaigns]);

  async function addLead(event) {
    event.preventDefault();
    try {
      await request("/leads", { method: "POST", body: JSON.stringify(leadForm) });
      setLeadForm({ name: "", email: "", company: "", role: "" });
      setNotice("Lead added successfully.");
      loadData();
    } catch (error) { setNotice(error.message); }
  }

  async function deleteLead(id) {
    try { await request(`/leads/${id}`, { method: "DELETE" }); loadData(); }
    catch (error) { setNotice(error.message); }
  }

  async function generateDraft(event) {
    event.preventDefault();
    try {
      const result = await request("/campaigns/generate-draft", {
        method: "POST", body: JSON.stringify(draftForm)
      });
      setDraft(result);
      setNotice("Email draft created. Review and edit it before using.");
    } catch (error) { setNotice(error.message); }
  }

  async function saveCampaign(event) {
    event.preventDefault();
    try {
      await request("/campaigns", {
        method: "POST",
        body: JSON.stringify({
          name: campaignName || "New outreach campaign",
          subject: draft.subject,
          body: draft.body,
          leadIds: []
        })
      });
      setCampaignName("");
      setNotice("Campaign saved as a draft.");
      loadData();
    } catch (error) { setNotice(error.message); }
  }

  async function updateStatus(id, status) {
    try { await request(`/campaigns/${id}/status`, { method: "PATCH", body: JSON.stringify({ status }) }); loadData(); }
    catch (error) { setNotice(error.message); }
  }

  async function deleteCampaign(id) {
    try { await request(`/campaigns/${id}`, { method: "DELETE" }); loadData(); }
    catch (error) { setNotice(error.message); }
  }

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <div className="brand"><span className="brand-mark">M</span><span>MailPilot</span></div>
        <p className="side-label">WORKSPACE</p>
        {["Overview", "Leads", "Email Studio", "Campaigns"].map(item => (
          <button key={item} className={`nav-item ${active === item ? "active" : ""}`} onClick={() => setActive(item)}>
            <span>{({Overview:"▦", Leads:"◎", "Email Studio":"✉", Campaigns:"◷"})[item]}</span>{item}
          </button>
        ))}
        <div className="sidebar-bottom"><div className="avatar">AS</div><div><b>Anushka Singh</b><small>Workspace owner</small></div></div>
      </aside>

      <main className="main">
        <header className="topbar"><div><span className="eyebrow">WORKSPACE / {active.toUpperCase()}</span><h1>{active === "Email Studio" ? "Email Studio" : active}</h1></div><span className="status-pill"><i /> Local workspace</span></header>
        {notice && <div className="notice">{notice}<button onClick={() => setNotice("")}>×</button></div>}

        {active === "Overview" && <>
          <section className="welcome"><div><span className="eyebrow light">YOUR OUTREACH, ORGANIZED</span><h2>Make every introduction count.</h2><p>Manage leads, prepare thoughtful emails and organize outreach campaigns in one place.</p><button className="primary" onClick={() => setActive("Email Studio")}>Create an email draft ↗</button></div><div className="welcome-art">✉<span>✦</span></div></section>
          <section className="stats">
            <Stat label="Total leads" value={stats.leads} hint="Contacts in your workspace" />
            <Stat label="Campaigns" value={stats.campaigns} hint="Saved outreach campaigns" />
            <Stat label="Draft campaigns" value={stats.drafts} hint="Waiting for your review" />
          </section>
          <section className="panel"><div className="panel-heading"><div><h3>Recent leads</h3><p>Your latest saved contacts</p></div><button className="text-button" onClick={() => setActive("Leads")}>View all →</button></div><LeadTable leads={leads.slice(0, 5)} onDelete={deleteLead} /></section>
        </>}

        {active === "Leads" && <section className="panel"><div className="panel-heading"><div><h3>Lead management</h3><p>Add and organize people you may contact.</p></div></div>
          <form className="lead-form" onSubmit={addLead}>
            <input placeholder="Full name *" value={leadForm.name} onChange={e=>setLeadForm({...leadForm,name:e.target.value})} required />
            <input type="email" placeholder="Email address *" value={leadForm.email} onChange={e=>setLeadForm({...leadForm,email:e.target.value})} required />
            <input placeholder="Company" value={leadForm.company} onChange={e=>setLeadForm({...leadForm,company:e.target.value})} />
            <input placeholder="Role" value={leadForm.role} onChange={e=>setLeadForm({...leadForm,role:e.target.value})} />
            <button className="primary">+ Add lead</button>
          </form>
          <LeadTable leads={leads} onDelete={deleteLead} />
        </section>}

        {active === "Email Studio" && <div className="studio-grid">
          <section className="panel"><div className="panel-heading"><div><h3>Personalized email draft</h3><p>Enter the recipient context to prepare a draft.</p></div></div>
            <form className="stack-form" onSubmit={generateDraft}>
              <label>Recipient name<input required placeholder="e.g. Priya Sharma" value={draftForm.name} onChange={e=>setDraftForm({...draftForm,name:e.target.value})}/></label>
              <label>Company<input placeholder="e.g. Acme Labs" value={draftForm.company} onChange={e=>setDraftForm({...draftForm,company:e.target.value})}/></label>
              <label>Role<input placeholder="e.g. Product Manager" value={draftForm.role} onChange={e=>setDraftForm({...draftForm,role:e.target.value})}/></label>
              <label>Reason for reaching out<textarea required rows="4" placeholder="Explain why you are contacting this person..." value={draftForm.purpose} onChange={e=>setDraftForm({...draftForm,purpose:e.target.value})}/></label>
              <button className="primary">Generate draft ↗</button>
            </form>
            <p className="helper">Note: This starter version uses a template-based generator, not a connected AI model.</p>
          </section>
          <section className="panel preview"><div className="panel-heading"><div><h3>Email preview</h3><p>Review and edit before saving.</p></div></div>
            <form className="stack-form" onSubmit={saveCampaign}>
              <label>Campaign name<input value={campaignName} onChange={e=>setCampaignName(e.target.value)} placeholder="e.g. Product partnership outreach"/></label>
              <label>Subject<input value={draft.subject} onChange={e=>setDraft({...draft,subject:e.target.value})} placeholder="Generated subject"/></label>
              <label>Email body<textarea rows="12" value={draft.body} onChange={e=>setDraft({...draft,body:e.target.value})} placeholder="Your email draft will appear here..."/></label>
              <button className="primary" disabled={!draft.subject || !draft.body}>Save campaign draft</button>
            </form>
          </section>
        </div>}

        {active === "Campaigns" && <section className="panel"><div className="panel-heading"><div><h3>Your campaigns</h3><p>Saved drafts. Nothing is sent automatically.</p></div></div>
          {campaigns.length === 0 ? <div className="empty">No campaigns yet. Create an email in Email Studio and save it here.</div> :
            <div className="campaign-list">{campaigns.map(c=><article className="campaign" key={c._id}><div><b>{c.name}</b><p>{c.subject}</p><span className={`tag ${c.status.toLowerCase()}`}>{c.status}</span></div><div className="campaign-actions"><button className="small-button" onClick={()=>updateStatus(c._id,c.status==="Draft"?"Ready":"Draft")}>{c.status==="Draft"?"Mark ready":"Move to draft"}</button><button className="delete-button" onClick={()=>deleteCampaign(c._id)}>Delete</button></div></article>)}</div>}
        </section>}
        <footer>MailPilot · Assignment prototype · Review every email before sending.</footer>
      </main>
    </div>
  );
}

function Stat({label,value,hint}) {
  return <div className="stat-card"><span>{label}</span><strong>{value}</strong><small>{hint}</small></div>;
}

function LeadTable({leads,onDelete}) {
  if (!leads.length) return <div className="empty">No leads yet. Add your first contact above.</div>;
  return <div className="table-wrap"><table><thead><tr><th>CONTACT</th><th>COMPANY</th><th>ROLE</th><th></th></tr></thead><tbody>
    {leads.map(lead=><tr key={lead._id}><td><b>{lead.name}</b><small>{lead.email}</small></td><td>{lead.company || "—"}</td><td>{lead.role || "—"}</td><td><button className="delete-button" onClick={()=>onDelete(lead._id)}>Delete</button></td></tr>)}
  </tbody></table></div>;
}