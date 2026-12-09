import { createFileRoute, Link, useNavigate, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useState } from "react";
import { toast } from "sonner";
import { adminTable as supabase } from "@/components/admin/Business";
import { adminLogout, changeAdminCredentials } from "@/lib/admin.functions";
import type { Tables } from "@/integrations/supabase/types";
import { Customers, Contracts, Jobs, Invoices, Reports } from "@/components/admin/Business";
import { services as siteServices, faqs as siteFaqs } from "@/lib/site";
import { settingFields } from "@/lib/content-schema";
import { FAQ_LIST_KEY, faqList, imageKey, type ContentMap, type FaqItem } from "@/lib/content";
import { loadContent, saveContent, textValue, uploadImage, withText } from "@/lib/admin-content";
import { claimFirstAdmin, getAdminStatus } from "@/lib/content.functions";
import { bn } from "@/lib/bn";

export const Route = createFileRoute("/_authenticated/admin")({
  head: () => ({
    meta: [
      { title: "Admin Panel | Dristy Unnayan Sangstha (DUS)" },
      { name: "description", content: "Manage DUS website content and visitor requests." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Admin Panel | DUS" },
      { property: "og:description", content: "DUS website admin panel." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: AdminPage,
});

type Tab = "dashboard" | "company" | "services" | "faqs" | "quotes" | "account" | "customers" | "amc" | "jobs" | "invoices" | "reports";

export const sitePages = [
  { key: "home", name: "Home", path: "/", icon: "fa-home", desc: "Slideshow, about, services, process, FAQ" },
  { key: "about", name: "About", path: "/about", icon: "fa-info-circle", desc: "Our story, founder and chairman" },
  { key: "services", name: "Services", path: "/services", icon: "fa-hand-holding-medical", desc: "All services overview" },
  { key: "amc", name: "Free Surgery", path: "/amc", icon: "fa-procedures", desc: "Free cataract surgery" },
  { key: "projects", name: "Activities", path: "/projects", icon: "fa-project-diagram", desc: "Our eye care activities" },
  { key: "journey", name: "Our Journey", path: "/journey", icon: "fa-route", desc: "AGM records and our journey" },
  { key: "industries", name: "Who We Serve", path: "/industries", icon: "fa-users", desc: "People we serve" },
  { key: "contact", name: "Contact", path: "/contact", icon: "fa-envelope", desc: "Contact details and form" },
  ...siteServices.map((s) => ({ key: `service-${s.slug}`, name: s.title, path: `/services/${s.slug}`, icon: s.icon, desc: "Service detail page" })),
];

type FaqDraft = { q: string; a: string; qBn: string; aBn: string };

function AdminPage() {
  const nav = useNavigate();
  const router = useRouter();
  const status = useServerFn(getAdminStatus);
  const claim = useServerFn(claimFirstAdmin);
  const [access, setAccess] = useState<"loading" | "ok" | "denied" | "claim">("loading");
  const [tab, setTab] = useState<Tab>("dashboard");
  const [saved, setSaved] = useState<ContentMap>({});
  const [draft, setDraft] = useState<ContentMap>({});
  const [faqs, setFaqs] = useState<FaqDraft[]>([]);
  const [faqDirty, setFaqDirty] = useState(false);
  const [quotes, setQuotes] = useState<Tables<"quote_requests">[]>([]);
  const [saving, setSaving] = useState(false);
  const dirty = Object.keys(draft).length > 0 || faqDirty;

  const loadAll = async () => {
    const content = await loadContent();
    setSaved(content);
    setDraft({});
    setFaqDirty(false);
    setFaqs(faqList(content, siteFaqs).map((f) => {
      const q = textValue(content, {}, f.q), a = textValue(content, {}, f.a);
      return { q: q.en, a: a.en, qBn: q.bn, aBn: a.bn };
    }));
    const q = await supabase.from("quote_requests").select("*").order("created_at", { ascending: false });
    setQuotes(q.data ?? []);
  };

  const check = async () => {
    try {
      const s = await status();
      if (s.isAdmin) { setAccess("ok"); await loadAll(); }
      else setAccess(s.canClaim ? "claim" : "denied");
    } catch { setAccess("denied"); }
  };
  useEffect(() => { void check(); }, []);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const setText = (d: string, lang: "en" | "bn", v: string) => setDraft((x) => withText(saved, x, d, lang, v));
  const tv = (d: string) => textValue(saved, draft, d);

  const save = async () => {
    setSaving(true);
    try {
      const out: ContentMap = { ...draft };
      if (faqDirty) {
        const list: FaqItem[] = faqs.filter((f) => f.q.trim()).map((f) => ({ q: f.q.trim(), a: f.a.trim() }));
        out[FAQ_LIST_KEY] = { en: JSON.stringify(list), bn: "", kind: "json" };
        // Each question's Bangla is stored against its English text.
        for (const f of faqs) {
          if (!f.q.trim()) continue;
          out[`text:${f.q.trim()}`] = { en: f.q.trim(), bn: f.qBn.trim() || (bn[f.q.trim()] ?? ""), kind: "text" };
          out[`text:${f.a.trim()}`] = { en: f.a.trim(), bn: f.aBn.trim() || (bn[f.a.trim()] ?? ""), kind: "text" };
        }
      }
      await saveContent(out);
      await loadAll();
      toast.success("Saved! Changes are live on the website.");
      await router.invalidate();
    } catch (e) {
      toast.error("Could not save: " + (e instanceof Error ? e.message : ""));
    } finally { setSaving(false); }
  };

  const upload = async (field: string, file: File) => {
    try {
      const url = await uploadImage(file, field);
      setDraft((x) => ({ ...x, [imageKey(field)]: { en: url, bn: url, kind: "image" } }));
      toast.success("Image uploaded — click Save to publish.");
    } catch (e) { toast.error("Upload failed: " + (e instanceof Error ? e.message : "")); }
  };

  const signOut = async () => {
    if (dirty && !confirm("You have unsaved changes. Sign out anyway?")) return;
    await adminLogout();
    await router.invalidate();
    void nav({ to: "/auth", replace: true });
  };

  const updateQuote = async (id: string, patch: { notes?: string; follow_up_date?: string | null; status?: string }) => {
    const { error } = await supabase.from("quote_requests").update(patch).eq("id", id);
    if (error) { toast.error(error.message); return; }
    setQuotes((q) => q.map((x) => (x.id === id ? { ...x, ...patch } : x)));
    toast.success("Updated");
  };
  const saveCustomer = async (q: Tables<"quote_requests">) => {
    const { error } = await supabase.from("customers").insert({ name: q.name, company: q.company, phone: q.phone, email: q.email, address: q.location, notes: `From request: ${q.service}` });
    if (error) toast.error(error.message); else toast.success("Saved to customers");
  };
  const deleteQuote = async (id: string) => {
    if (!confirm("Delete this request?")) return;
    const { error } = await supabase.from("quote_requests").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setQuotes((q) => q.filter((x) => x.id !== id));
  };

  if (access === "loading") return <div className="p-5 text-center">Loading…</div>;
  if (access === "claim") return (
    <div className="p-5 text-center">
      <h3>Set up the administrator</h3>
      <p className="text-muted">No administrator exists yet. Make this account the website administrator.</p>
      <button className="btn btn-primary mt-2" onClick={async () => {
        try { await claim(); toast.success("You are now the administrator."); setAccess("loading"); await check(); }
        catch { toast.error("Could not set up the administrator."); void check(); }
      }}>Make me the administrator</button>
      <div><button className="btn btn-link mt-3" onClick={() => void signOut()}>Sign out</button></div>
    </div>
  );
  if (access === "denied") return (
    <div className="p-5 text-center"><h3>No admin access</h3><p className="text-muted">This account is not the website administrator.</p><button className="btn btn-primary mt-3" onClick={() => void signOut()}>Sign out</button></div>
  );

  const newCount = quotes.filter((q) => q.status === "new").length;
  const tabs: [Tab, string, string][] = [
    ["dashboard", "Dashboard", "fa-th-large"],
    ["quotes", `Requests${newCount ? ` (${newCount})` : ""}`, "fa-inbox"],
    ["customers", "Customers", "fa-users"],
    ["amc", "Contracts", "fa-file-contract"],
    ["jobs", "Jobs", "fa-wrench"],
    ["invoices", "Invoices", "fa-file-invoice-dollar"],
    ["reports", "Reports", "fa-chart-bar"],
    ["company", "Contact Info", "fa-building"],
    ["services", "Services", "fa-hand-holding-medical"],
    ["faqs", "FAQs", "fa-question-circle"],
    ["account", "Account", "fa-user-cog"],
  ];

  const pair = (d: string, label: string, rows = 1) => {
    const v = tv(d);
    const id = `f-${d.replace(/[^A-Za-z0-9]/g, "").slice(0, 40)}-${d.length}`;
    return (
      <div className="row g-2 mb-3">
        <div className="col-md-6">
          <label className="form-label small mb-1" htmlFor={`${id}-en`}>{label} (English)</label>
          {rows > 1 ? <textarea className="form-control" rows={rows} id={`${id}-en`} value={v.en} onChange={(e) => setText(d, "en", e.target.value)} />
            : <input className="form-control" id={`${id}-en`} value={v.en} onChange={(e) => setText(d, "en", e.target.value)} />}
        </div>
        <div className="col-md-6">
          <label className="form-label small mb-1" htmlFor={`${id}-bn`}>{label} (বাংলা)</label>
          {rows > 1 ? <textarea className="form-control" rows={rows} id={`${id}-bn`} value={v.bn} onChange={(e) => setText(d, "bn", e.target.value)} />
            : <input className="form-control" id={`${id}-bn`} value={v.bn} onChange={(e) => setText(d, "bn", e.target.value)} />}
        </div>
      </div>
    );
  };
  const imgOf = (field: string, fallback: string) => draft[imageKey(field)]?.en || saved[imageKey(field)]?.en || fallback;

  return (
    <div className="bg-light" style={{ minHeight: "100vh" }}>
      <header className="bg-dark text-white sticky-top" style={{ zIndex: 50 }}>
        <div className="container d-flex flex-wrap align-items-center gap-3 py-3">
          <h4 className="text-white m-0 me-auto">DUS <span className="text-primary">Admin</span></h4>
          <a href="/" target="_blank" rel="noreferrer" className="btn btn-outline-light btn-sm"><i className="fa fa-external-link-alt me-1"></i>View site</a>
          <button className="btn btn-primary btn-sm px-3" onClick={() => void save()} disabled={saving || !dirty}>
            {saving ? "Saving…" : dirty ? "Save changes •" : "Saved"}
          </button>
          <button className="btn btn-outline-light btn-sm" onClick={() => void signOut()}>Sign out</button>
        </div>
      </header>
      <div className="container py-4">
        <div className="d-flex flex-wrap gap-2 mb-4">
          {tabs.map(([k, label, icon]) => (
            <button key={k} className={`btn ${tab === k ? "btn-primary" : "btn-light border"}`} onClick={() => setTab(k)}>
              <i className={`fa ${icon} me-2`}></i>{label}
            </button>
          ))}
        </div>

        {tab === "dashboard" && <Dashboard quotes={quotes} newCount={newCount} servicesCount={siteServices.length} faqCount={faqs.length} go={setTab} />}
        {tab === "account" && <Account />}
        {tab === "customers" && <Customers />}
        {tab === "amc" && <Contracts />}
        {tab === "jobs" && <Jobs />}
        {tab === "invoices" && <Invoices />}
        {tab === "reports" && <Reports />}

        {tab === "company" && (
          <div className="bg-white p-4 shadow-sm">
            <h4 className="mb-4">Contact information (shown across the website)</h4>
            {settingFields.map((f) => <div key={f.label}>{pair(f.value, f.label, f.multiline ? 2 : 1)}</div>)}
            <p className="text-muted small m-0">Phone and WhatsApp links are made from the English phone number.</p>
          </div>
        )}

        {tab === "services" && siteServices.map((s, i) => (
          <div className="bg-white p-4 shadow-sm mb-4" key={s.slug}>
            <div className="row g-4">
              <div className="col-md-3">
                <img src={imgOf(`services.${i}.image`, s.image)} alt={s.title} className="w-100 mb-2" style={{ aspectRatio: "4/3", objectFit: "cover" }} />
                <label className="btn btn-outline-primary btn-sm w-100">
                  <i className="fa fa-upload me-1"></i>Change image
                  <input type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void upload(`services.${i}.image`, f); }} />
                </label>
              </div>
              <div className="col-md-9">
                {pair(s.title, "Title")}
                {pair(s.summary, "Summary", 2)}
                {s.items.map((it, n) => <div key={n}>{pair(it, `Included ${n + 1}`)}</div>)}
                {pair(s.cta, "Button text")}
              </div>
            </div>
          </div>
        ))}

        {tab === "faqs" && (
          <div className="bg-white p-4 shadow-sm">
            {faqs.map((f, i) => {
              const upd = (p: Partial<FaqDraft>) => { setFaqs(faqs.map((x, j) => (j === i ? { ...x, ...p } : x))); setFaqDirty(true); };
              return (
                <div className="border-bottom pb-3 mb-3" key={i}>
                  <div className="d-flex gap-2 mb-2">
                    <input className="form-control fw-bold" placeholder="Question (English)" value={f.q} onChange={(e) => upd({ q: e.target.value })} />
                    <button className="btn btn-outline-danger" onClick={() => { setFaqs(faqs.filter((_, j) => j !== i)); setFaqDirty(true); }} aria-label="Delete question"><i className="fa fa-trash"></i></button>
                  </div>
                  <textarea className="form-control mb-2" rows={2} placeholder="Answer (English)" value={f.a} onChange={(e) => upd({ a: e.target.value })} />
                  <input className="form-control fw-bold mb-2" placeholder="প্রশ্ন (বাংলা)" value={f.qBn} onChange={(e) => upd({ qBn: e.target.value })} />
                  <textarea className="form-control" rows={2} placeholder="উত্তর (বাংলা)" value={f.aBn} onChange={(e) => upd({ aBn: e.target.value })} />
                </div>
              );
            })}
            <button className="btn btn-outline-primary" onClick={() => { setFaqs([...faqs, { q: "", a: "", qBn: "", aBn: "" }]); setFaqDirty(true); }}><i className="fa fa-plus me-1"></i>Add question</button>
          </div>
        )}

        {tab === "quotes" && (
          <div className="bg-white p-4 shadow-sm">
            {quotes.length === 0 && <p className="text-muted m-0">No requests yet.</p>}
            {quotes.map((q) => (
              <div key={q.id} className="border p-3 mb-3" style={{ borderLeft: q.status === "new" ? "4px solid var(--primary)" : undefined }}>
                <div className="d-flex flex-wrap justify-content-between gap-2">
                  <h5 className="m-0">{q.name}{q.company ? ` · ${q.company}` : ""}</h5>
                  <small className="text-muted">{new Date(q.created_at).toLocaleString()}</small>
                </div>
                <p className="mb-1 mt-2"><strong>{q.service}</strong>{q.property_type ? ` · ${q.property_type}` : ""} · {q.location}</p>
                <p className="mb-2"><a href={`tel:${q.phone}`}>{q.phone}</a>{q.email ? <> · <a href={`mailto:${q.email}`}>{q.email}</a></> : null}</p>
                <p className="mb-3" style={{ whiteSpace: "pre-wrap" }}>{q.details}</p>
                <div className="d-flex flex-wrap gap-2 mb-2">
                  <textarea className="form-control form-control-sm" rows={1} style={{ flex: "1 1 260px" }} placeholder="Internal notes…" defaultValue={q.notes ?? ""}
                    onBlur={(e) => { if (e.target.value !== (q.notes ?? "")) void updateQuote(q.id, { notes: e.target.value }); }} />
                  <label className="small d-flex align-items-center gap-1">Follow-up
                    <input type="date" className="form-control form-control-sm" defaultValue={q.follow_up_date ?? ""} onChange={(e) => void updateQuote(q.id, { follow_up_date: e.target.value || null })} />
                  </label>
                  {q.follow_up_date && q.status !== "done" && q.follow_up_date <= new Date().toISOString().slice(0, 10) && <span className="badge bg-danger align-self-center">Follow-up due</span>}
                </div>
                <div className="d-flex flex-wrap gap-2">
                  <select className="form-select form-select-sm" style={{ width: 160 }} value={q.status} onChange={(e) => void updateQuote(q.id, { status: e.target.value })} aria-label="Status">
                    <option value="new">New</option><option value="contacted">Contacted</option><option value="scheduled">Scheduled</option><option value="treated">Treated</option><option value="closed">Closed</option><option value="done">Done</option>
                  </select>
                  <button className="btn btn-sm btn-outline-primary" onClick={() => void saveCustomer(q)}><i className="fa fa-user-plus me-1"></i>Save as customer</button>
                  <button className="btn btn-sm btn-outline-danger" onClick={() => void deleteQuote(q.id)}>Delete</button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

function Dashboard({ quotes, newCount, servicesCount, faqCount, go }: {
  quotes: Tables<"quote_requests">[]; newCount: number; servicesCount: number; faqCount: number; go: (t: Tab) => void;
}) {
  const week = quotes.filter((q) => Date.now() - new Date(q.created_at).getTime() < 7 * 864e5).length;
  const stats: [number, string, Tab][] = [
    [newCount, "New requests", "quotes"],
    [week, "Requests this week", "quotes"],
    [servicesCount, "Services listed", "services"],
    [faqCount, "FAQ questions", "faqs"],
  ];
  return (
    <>
      <div className="row g-3 mb-4">
        {stats.map(([n, label, t]) => (
          <div className="col-6 col-lg-3" key={label}>
            <button className="adm-stat w-100 text-start border-0" onClick={() => go(t)}>
              <strong>{n}</strong><span>{label}</span>
            </button>
          </div>
        ))}
      </div>

      <h4 className="mb-1">Which page do you want to edit?</h4>
      <p className="text-muted mb-3">Open a page to change its texts and photos directly on the page, in English and বাংলা.</p>
      <div className="row g-3 mb-5">
        {sitePages.map((p) => (
          <div className="col-sm-6 col-lg-4 col-xl-3" key={p.key}>
            <Link to="/admin/pages/$page" params={{ page: p.key }} className="adm-page is-ready text-reset text-decoration-none">
              <span className="adm-page-icon"><i className={`fa ${p.icon}`}></i></span>
              <h5 className="m-0">{p.name}</h5>
              <small className="text-muted">{p.desc}</small>
              <span className="text-primary mt-auto fw-bold"><i className="fa fa-pen me-1"></i>Edit page</span>
            </Link>
          </div>
        ))}
      </div>

      <div className="row g-4">
        <div className="col-lg-8">
          <div className="bg-white p-4 shadow-sm h-100">
            <div className="d-flex justify-content-between align-items-center mb-3">
              <h5 className="m-0">Latest requests</h5>
              <button className="btn btn-link btn-sm" onClick={() => go("quotes")}>See all</button>
            </div>
            {quotes.length === 0 && <p className="text-muted m-0">No requests yet.</p>}
            {quotes.slice(0, 5).map((q) => (
              <div key={q.id} className="d-flex justify-content-between border-bottom py-2 gap-2">
                <span><strong>{q.name}</strong> · {q.service}</span>
                <span className="text-nowrap">
                  {q.status === "new" && <span className="badge bg-primary me-2">New</span>}
                  <small className="text-muted">{new Date(q.created_at).toLocaleDateString()}</small>
                </span>
              </div>
            ))}
          </div>
        </div>
        <div className="col-lg-4">
          <div className="bg-white p-4 shadow-sm h-100">
            <h5 className="mb-3">Quick actions</h5>
            <div className="d-grid gap-2">
              <Link to="/admin/pages/$page" params={{ page: "home" }} className="btn btn-primary"><i className="fa fa-pen me-2"></i>Edit home page</Link>
              <button className="btn btn-light border" onClick={() => go("company")}><i className="fa fa-phone me-2"></i>Update contact info</button>
              <button className="btn btn-light border" onClick={() => go("services")}><i className="fa fa-hand-holding-medical me-2"></i>Manage services</button>
              <button className="btn btn-light border" onClick={() => go("account")}><i className="fa fa-key me-2"></i>Change password</button>
              <a href="/" target="_blank" rel="noreferrer" className="btn btn-light border"><i className="fa fa-external-link-alt me-2"></i>Open website</a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

function Account() {
  const save = useServerFn(changeAdminCredentials);
  const [f, setF] = useState({ current: "", username: "admin", password: "" });
  const [busy, setBusy] = useState(false);
  return (
    <div className="bg-white p-4 shadow-sm" style={{ maxWidth: 480 }}>
      <h4 className="mb-3">Admin account</h4>
      <p className="text-muted">Change the username and password used to sign in.</p>
      <form onSubmit={async (e) => {
        e.preventDefault(); setBusy(true);
        try {
          const r = await save({ data: f });
          if (r.ok) { toast.success("Login details updated."); setF({ ...f, current: "", password: "" }); }
          else toast.error(r.error || "Could not save.");
        } catch { toast.error("Check the fields: username 3+ characters, password 6+ characters."); }
        setBusy(false);
      }}>
        <label className="form-label" htmlFor="acc-cur">Current password</label>
        <input id="acc-cur" type="password" className="form-control mb-3" value={f.current} onChange={(e) => setF({ ...f, current: e.target.value })} required />
        <label className="form-label" htmlFor="acc-user">New username</label>
        <input id="acc-user" className="form-control mb-3" value={f.username} onChange={(e) => setF({ ...f, username: e.target.value })} required />
        <label className="form-label" htmlFor="acc-pw">New password</label>
        <input id="acc-pw" type="password" className="form-control mb-3" value={f.password} onChange={(e) => setF({ ...f, password: e.target.value })} minLength={6} required />
        <button className="btn btn-primary px-4" disabled={busy}>{busy ? "Saving…" : "Save login details"}</button>
      </form>
    </div>
  );
}
