import { createFileRoute, Link, useRouter } from "@tanstack/react-router";
import { useServerFn } from "@tanstack/react-start";
import { useEffect, useMemo, useRef, useState, type MouseEvent, type JSX } from "react";
import { toast } from "sonner";
import { EditContext, ContentProvider } from "@/lib/editable";
import { LangProvider, useLang } from "@/lib/i18n";
import { imageKey, type ContentMap } from "@/lib/content";
import { loadContent, saveContent, uploadImage, withText } from "@/lib/admin-content";
import { getAdminStatus } from "@/lib/content.functions";
import { SiteLayout } from "@/components/site/Layout";
import { HomeContent } from "@/components/site/HomeContent";
import { AboutPage } from "@/components/site/pages/AboutPage";
import { ServicesPage } from "@/components/site/pages/ServicesPage";
import { AmcPage } from "@/components/site/pages/AmcPage";
import { ProjectsPage } from "@/components/site/pages/ProjectsPage";
import { JourneyPage } from "@/components/site/pages/JourneyPage";
import { IndustriesPage } from "@/components/site/pages/IndustriesPage";
import { ContactPage } from "@/components/site/pages/ContactPage";
import { ServiceDetailPage } from "@/components/site/pages/ServiceDetailPage";
import { services as siteServices } from "@/lib/site";

// Every editable page: key in the URL, its name, live path and the page body.
const editorPages: Record<string, { name: string; path: string; render: () => JSX.Element }> = {
  home: { name: "Home", path: "/", render: () => <HomeContent /> },
  about: { name: "About", path: "/about", render: () => <AboutPage /> },
  services: { name: "Services", path: "/services", render: () => <ServicesPage /> },
  amc: { name: "Free Surgery", path: "/amc", render: () => <AmcPage /> },
  projects: { name: "Activities", path: "/projects", render: () => <ProjectsPage /> },
  journey: { name: "Our Journey", path: "/journey", render: () => <JourneyPage /> },
  industries: { name: "Who We Serve", path: "/industries", render: () => <IndustriesPage /> },
  contact: { name: "Contact", path: "/contact", render: () => <ContactPage /> },
  ...Object.fromEntries(siteServices.map((s) => [`service-${s.slug}`, { name: s.title, path: `/services/${s.slug}`, render: () => <ServiceDetailPage slug={s.slug} /> }])),
};

export const Route = createFileRoute("/_authenticated/admin_/pages/$page")({
  head: () => ({
    meta: [
      { title: "Edit Page | DUS Admin" },
      { name: "description", content: "Edit the texts and images of a DUS website page." },
      { name: "robots", content: "noindex" },
      { property: "og:title", content: "Edit Page | DUS Admin" },
      { property: "og:description", content: "DUS page editor." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: PageEditor,
});

function PageEditor() {
  const { page } = Route.useParams();
  const { lang } = useLang();
  const def = editorPages[page];
  const router = useRouter();
  const status = useServerFn(getAdminStatus);
  const [ready, setReady] = useState<"loading" | "ok" | "denied">("loading");
  const [saved, setSaved] = useState<ContentMap>({});
  const [draft, setDraft] = useState<ContentMap>({});
  const [saving, setSaving] = useState(false);
  const [uploading, setUploading] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);
  const pickKey = useRef<string>("");
  const dirty = Object.keys(draft).length > 0;

  useEffect(() => {
    void (async () => {
      try {
        const s = await status();
        if (!s.isAdmin) { setReady("denied"); return; }
        setSaved(await loadContent());
        setReady("ok");
      } catch { setReady("denied"); }
    })();
  }, []);

  useEffect(() => {
    const h = (e: BeforeUnloadEvent) => { if (dirty) { e.preventDefault(); e.returnValue = ""; } };
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  const merged = useMemo(() => ({ ...saved, ...draft }), [saved, draft]);

  const onFile = async (file: File) => {
    const k = pickKey.current;
    if (!k) return;
    setUploading(true);
    try {
      const url = await uploadImage(file, k);
      setDraft((d) => ({ ...d, [imageKey(k)]: { en: url, bn: url, kind: "image" } }));
      toast.success("Image changed — click Save to publish.");
    } catch (e) {
      toast.error("Upload failed: " + (e instanceof Error ? e.message : ""));
    } finally { setUploading(false); }
  };

  const save = async () => {
    setSaving(true);
    try {
      await saveContent(draft);
      setSaved(await loadContent());
      setDraft({});
      toast.success(`Saved! The ${def?.name ?? ""} page is updated.`);
      await router.invalidate();
    } catch (e) {
      toast.error("Could not save: " + (e instanceof Error ? e.message : ""));
    } finally { setSaving(false); }
  };

  const reset = () => {
    if (!confirm("Discard all unsaved changes?")) return;
    setDraft({});
  };

  // Keep the admin on this page: links inside the preview don't navigate while editing.
  const blockLinks = (e: MouseEvent) => {
    if ((e.target as HTMLElement).closest("a")) e.preventDefault();
  };

  if (ready === "loading") return <div className="p-5 text-center">Loading editor…</div>;
  if (!def) return <div className="p-5 text-center"><h3>Page not found</h3><Link to="/admin" className="btn btn-primary mt-3">Back</Link></div>;
  if (ready === "denied") return <div className="p-5 text-center"><h3>No admin access</h3><Link to="/admin" className="btn btn-primary mt-3">Back</Link></div>;

  return (
    <ContentProvider value={merged}>
      <LangProvider initial={lang}>
        <EditorBody
          def={def} dirty={dirty} saving={saving} uploading={uploading}
          onSave={() => void save()} onReset={reset}
          setText={(d, l, v) => setDraft((x) => withText(saved, x, d, l, v))}
          pick={(k) => { pickKey.current = k; fileRef.current?.click(); }}
          blockLinks={blockLinks}
        />
        <input ref={fileRef} type="file" accept="image/*" hidden onChange={(e) => { const f = e.target.files?.[0]; e.target.value = ""; if (f) void onFile(f); }} />
      </LangProvider>
    </ContentProvider>
  );
}

function EditorBody({ def, dirty, saving, uploading, onSave, onReset, setText, pick, blockLinks }: {
  def: { name: string; path: string; render: () => JSX.Element };
  dirty: boolean; saving: boolean; uploading: boolean;
  onSave: () => void; onReset: () => void;
  setText: (d: string, lang: "en" | "bn", v: string) => void;
  pick: (k: string) => void;
  blockLinks: (e: MouseEvent) => void;
}) {
  const { lang, setLang } = useLang();
  const ctx = useMemo(() => ({ edit: true, setText: (d: string, v: string) => setText(d, lang, v), pick }), [lang, setText, pick]);
  return (
    <>
      <div className="cms-toolbar">
        <Link to="/admin" className="btn btn-outline-light btn-sm"><i className="fa fa-arrow-left me-1"></i>Dashboard</Link>
        <div className="cms-toolbar-title">Editing: <strong>{def.name}</strong>
          <small className="d-none d-md-inline">Click any text to type · click any photo to replace it</small>
        </div>
        <div className="btn-group btn-group-sm" role="group" aria-label="Editing language">
          <button className={`btn ${lang === "en" ? "btn-primary" : "btn-outline-light"}`} onClick={() => setLang("en")}>English</button>
          <button className={`btn ${lang === "bn" ? "btn-primary" : "btn-outline-light"}`} onClick={() => setLang("bn")}>বাংলা</button>
        </div>
        {uploading && <span className="cms-toolbar-note">Uploading…</span>}
        <a href={def.path} target="_blank" rel="noreferrer" className="btn btn-outline-light btn-sm">View live</a>
        <button className="btn btn-outline-light btn-sm" onClick={onReset} disabled={!dirty}>Discard</button>
        <button className="btn btn-primary btn-sm px-4" onClick={onSave} disabled={saving || !dirty}>
          {saving ? "Saving…" : dirty ? "Save changes •" : "Saved"}
        </button>
      </div>
      <div className="cms-editing" onClickCapture={blockLinks}>
        <EditContext.Provider value={ctx}>
          <SiteLayout>{def.render()}</SiteLayout>
        </EditContext.Provider>
      </div>
    </>
  );
}
