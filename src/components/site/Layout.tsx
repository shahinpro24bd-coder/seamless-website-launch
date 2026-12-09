import { useLang, useT } from "@/lib/i18n";
import { T, Img, useContent } from "@/lib/editable";
import { Link } from "@tanstack/react-router";
import { useEffect, useState, type ReactNode } from "react";
import { services } from "@/lib/site";
import { useCompany } from "@/lib/use-company";
const logo = { url: "/media/dus_logo_clear.png" };


export function Topbar() {
  const tr = useT();
  const company = useCompany();
  return (
    <div className="container-fluid bg-dark p-0">
      <div className="row gx-0 d-none d-lg-flex">
        <div className="col-lg-7 px-5 text-start">
          <div className="h-100 d-inline-flex align-items-center py-3 me-3">
            <a className="text-body px-2" href={company.phoneHref}>
              <i className="fa fa-phone-alt text-primary me-2"></i>
              {company.phone}
            </a>
            <a className="text-body px-2" href={`mailto:${company.email}`}>
              <i className="fa fa-envelope-open text-primary me-2"></i>
              {company.email}
            </a>
          </div>
        </div>
        <div className="col-lg-5 px-5 text-end">
          <div className="h-100 d-inline-flex align-items-center py-3 me-2">
            <span className="text-body px-2">
              <i className="fa fa-clock text-primary me-2"></i>
              {company.hours}
            </span>
          </div>
          <div className="h-100 d-inline-flex align-items-center">
            <a className="btn btn-sm-square btn-outline-body me-1" href={company.whatsappHref} target="_blank" rel="noreferrer" aria-label={tr("WhatsApp")}>
              <i className="fab fa-whatsapp"></i>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}

const navLinks = [
  { to: "/", label: "Home", exact: true },
  { to: "/about", label: "About" },
  { to: "/services", label: "Services" },
  { to: "/projects", label: "Activities" },
] as const;

export const moreLinks = [
  { to: "/amc", label: "Free Cataract Surgery", desc: "Partner hospitals & how to apply", icon: "fa-eye" },
  { to: "/industries", label: "Who We Serve", desc: "Poor families, children & elderly", icon: "fa-users" },
  { to: "/journey", label: "Our Journey", desc: "OPD records, hospitals & AGM 2020", icon: "fa-route" },
] as const;

// Flags are drawn here so they look the same on every device (flag emoji do not show on Windows).
function FlagUK() {
  return (
    <svg viewBox="0 0 60 40" width="22" height="15" aria-hidden="true">
      <rect width="60" height="40" fill="#012169" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#fff" strokeWidth="8" />
      <path d="M0 0l60 40M60 0L0 40" stroke="#C8102E" strokeWidth="3" />
      <path d="M30 0v40M0 20h60" stroke="#fff" strokeWidth="12" />
      <path d="M30 0v40M0 20h60" stroke="#C8102E" strokeWidth="7" />
    </svg>
  );
}
function FlagBD() {
  return (
    <svg viewBox="0 0 60 40" width="22" height="15" aria-hidden="true">
      <rect width="60" height="40" fill="#006A4E" />
      <circle cx="27" cy="20" r="11" fill="#F42A41" />
    </svg>
  );
}

export function LangToggle() {
  const { lang, setLang } = useLang();
  return (
    <div className="lang-toggle" role="group" aria-label="Language / ভাষা">
      <button type="button" className={lang === "en" ? "is-active" : ""} aria-label="English" aria-pressed={lang === "en"} onClick={() => setLang("en")}>
        <FlagUK /><span>EN</span>
      </button>
      <button type="button" className={lang === "bn" ? "is-active" : ""} aria-label="বাংলা" aria-pressed={lang === "bn"} onClick={() => setLang("bn")}>
        <FlagBD /><span>বাংলা</span>
      </button>
    </div>
  );
}

export function Navbar() {
  const tr = useT();
  const company = useCompany();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const close = () => setOpen(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [open]);

  return (
    <>
      <header className={`qn ${scrolled ? "qn--scrolled" : ""}`}>
        <div className="qn-inner">
          <Link to="/" className="qn-brand" onClick={close} aria-label={tr("DUS home")}>
            <Img src={logo.url} alt={tr("DUS – Unite For Sight logo")} style={{ height: 58, width: "auto" }} />
            <span className="qn-brand-text">
              <strong><T d={"DUS"} /></strong>
              <small><T d={"Unite For Sight"} /></small>
            </span>
          </Link>

          <nav className="qn-links" aria-label={tr("Main")}>
            {navLinks.map((l) => (
              <Link key={l.to} to={l.to} className="qn-link" activeProps={{ className: "qn-link is-active" }}
                activeOptions={{ exact: "exact" in l }}>
                <span><T d={l.label} /></span>
              </Link>
            ))}
            <div className="qn-more">
              <button type="button" className="qn-link qn-more-btn" aria-haspopup="true">
                <span><T d={"More"} /></span><i className="fa fa-chevron-down"></i>
              </button>
              <div className="qn-panel">
                {moreLinks.map((m) => (
                  <Link key={m.to} to={m.to} className="qn-panel-item" activeProps={{ className: "qn-panel-item is-active" }}>
                    <span className="qn-panel-icon"><i className={`fa ${m.icon}`}></i></span>
                    <span className="qn-panel-text"><strong><T d={m.label} /></strong><small><T d={m.desc} /></small></span>
                    <i className="fa fa-arrow-right qn-panel-arrow"></i>
                  </Link>
                ))}
              </div>
            </div>
            <Link to="/contact" className="qn-link" activeProps={{ className: "qn-link is-active" }}><span><T d={"Contact"} /></span></Link>
          </nav>

          <div className="qn-actions">
            <LangToggle />
            <a href={company.phoneHref} className="qn-call">
              <span className="qn-call-icon"><i className="fa fa-phone-alt"></i></span>
              <span className="qn-call-text"><small><T d={"Call Us"} /></small><strong>{company.phone}</strong></span>
            </a>
            <Link to="/contact" className="qn-cta">
              <span><T d={"Get Help"} /></span><i className="fa fa-arrow-right"></i>
            </Link>
            <button type="button" className={`qn-burger ${open ? "is-open" : ""}`} aria-label={tr("Menu")} aria-expanded={open} onClick={() => setOpen(!open)}>
              <span></span><span></span><span></span>
            </button>
          </div>
        </div>
        <span className="qn-progress" aria-hidden="true" />
      </header>

      <div className={`qn-drawer ${open ? "is-open" : ""}`} aria-hidden={!open}>
        <div className="qn-drawer-backdrop" onClick={close} />
        <aside className="qn-drawer-panel">
          <div className="qn-drawer-kicker"><T d={"Navigation"} /></div>
          {[...navLinks, ...moreLinks, { to: "/contact", label: "Contact" } as const].map((l, i) => (
            <Link key={l.to} to={l.to} className="qn-drawer-link" activeProps={{ className: "qn-drawer-link is-active" }}
              activeOptions={{ exact: l.to === "/" }} onClick={close} style={{ transitionDelay: open ? `${80 + i * 45}ms` : "0ms" }}>
              <em><T d={String(i + 1).padStart(2, "0")} /></em><T d={l.label} /><i className="fa fa-arrow-right"></i>
            </Link>
          ))}
          <div className="qn-drawer-foot">
            <a href={company.phoneHref} className="qn-cta w-100 justify-content-center"><i className="fa fa-phone-alt"></i><span>{company.phone}</span></a>
            <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="qn-drawer-wa"><i className="fab fa-whatsapp"></i> <T d={"Chat on WhatsApp"} /></a>
          </div>
        </aside>
      </div>
    </>
  );
}

export function PageHeader({ title, crumb, image }: { title: string; crumb: string; image: string }) {
  const tr = useT();
  const { get } = useContent();
  return (
    <div
      className="container-fluid page-header py-5 mb-5"
      style={{ backgroundImage: `linear-gradient(rgba(0,0,0,.55), rgba(0,0,0,.55)), url(${get(image, image)})`, backgroundPosition: "center 28%" }}
    >
      <div className="container py-5">
        <h1 className="display-1 text-white animated slideInDown"><T d={title} /></h1>
        <nav aria-label={tr("breadcrumb")} className="animated slideInDown">
          <ol className="breadcrumb text-uppercase mb-0">
            <li className="breadcrumb-item"><Link className="text-white" to="/"><T d={"Home"} /></Link></li>
            <li className="breadcrumb-item text-primary active" aria-current="page"><T d={crumb} /></li>
          </ol>
        </nav>
      </div>
    </div>
  );
}

export function SectionTitle({ kicker, title, k }: { kicker: string; title: string; k?: string | undefined }) {
  return (
    <div className="text-center mx-auto mb-5" style={{ maxWidth: 650 }}>
      <h4 className="section-title"><T k={k && `${k}.kicker`} d={kicker} line /></h4>
      <h1 className="display-5 mb-4"><T k={k && `${k}.title`} d={title} /></h1>
    </div>
  );
}

export function Footer() {
  const tr = useT();
  const company = useCompany();
  return (
    <div className="container-fluid bg-dark text-body footer ft-pro mt-5 pt-5 px-0">
      <span className="ft-glow" aria-hidden="true" />
      <div className="container ft-top">
        <div className="ft-cta">
          <div><span className="ft-cta-kicker"><T d={"Get In Touch"} /></span><h2 className="mb-0"><T d={"Need free eye treatment? We are here to help."} /></h2></div>
          <div className="d-flex flex-wrap gap-2">
            <a href={company.phoneHref} className="btn btn-primary py-3 px-4"><i className="fa fa-phone-alt me-2"></i>{company.phone}</a>
            <a href={company.whatsappHref} target="_blank" rel="noreferrer" className="btn ft-ghost py-3 px-4"><i className="fab fa-whatsapp me-2"></i><T d={"WhatsApp"} /></a>
          </div>
        </div>
      </div>
      <div className="container py-5">
        <div className="row g-5">
          <div className="col-lg-3 col-md-6">
            <Img src={logo.url} alt={tr("DUS – Unite For Sight logo")} className="mb-3" style={{ height: 90, width: "auto", background: "#fff", padding: 8, borderRadius: 8 }} />
            <h3 className="text-light mb-4 ft-h"><T d={"Dristy Unnayan Sangstha"} /></h3>
            <p><T d={"A registered non-profit (Reg. No. Dha-08926, 28-07-2011) giving free eye treatment to poor and needy people in Bangladesh."} /></p>
            <div className="d-flex pt-2">
              <a className="btn btn-square btn-outline-body me-1" href={company.whatsappHref} target="_blank" rel="noreferrer" aria-label={tr("WhatsApp")}><i className="fab fa-whatsapp"></i></a>
            </div>
          </div>
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4 ft-h"><T d={"Our Services"} /></h3>
            {services.map((s) => (
              <Link key={s.slug} className="btn btn-link" to="/services/$slug" params={{ slug: s.slug }}><T d={s.title} /></Link>
            ))}
          </div>
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4 ft-h"><T d={"Quick Links"} /></h3>
            <Link className="btn btn-link" to="/"><T d={"Home"} /></Link>
            <Link className="btn btn-link" to="/about"><T d={"About Us"} /></Link>
            <Link className="btn btn-link" to="/services"><T d={"Services"} /></Link>
            <Link className="btn btn-link" to="/projects"><T d={"Activities"} /></Link>
            <Link className="btn btn-link" to="/amc"><T d={"Free Cataract Surgery"} /></Link>
            <Link className="btn btn-link" to="/journey"><T d={"Our Journey"} /></Link>
            <Link className="btn btn-link" to="/contact"><T d={"Contact Us"} /></Link>
          </div>
          <div className="col-lg-3 col-md-6">
            <h3 className="text-light mb-4 ft-h"><T d={"Contact"} /></h3>
            <p className="mb-2"><i className="fa fa-map-marker-alt text-primary me-3"></i>{company.address}</p>
            <p className="mb-2"><i className="fa fa-phone-alt text-primary me-3"></i>{company.phone}</p>
            <p className="mb-2"><i className="fab fa-whatsapp text-primary me-3"></i><T d={"WhatsApp Us"} /></p>
            <p className="mb-2"><i className="fa fa-envelope text-primary me-3"></i>{company.email}</p>
          </div>
        </div>
      </div>
      <div className="container-fluid copyright">
        <div className="container">
          <div className="row">
            <div className="col-md-6 text-center text-md-start mb-3 mb-md-0">
              &copy; {tr(String(new Date().getFullYear()))} <Link to="/"><T d={"Dristy Unnayan Sangstha (DUS) Dhaka"} /></Link>. <T d={"All Rights Reserved."} />
            </div>
            <div className="col-md-6 text-center text-md-end"><T d={"Kalabagan, Dhaka, Bangladesh"} /> · <Link to="/admin" className="small" aria-label="Admin">Admin</Link></div>
          </div>
        </div>
      </div>
    </div>
  );
}

function BackToTop() {
  const tr = useT();
  const company = useCompany();
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => setShow(window.scrollY > 300);
    window.addEventListener("scroll", on);
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <>
      <a href={company.whatsappHref} target="_blank" rel="noreferrer" aria-label={tr("Chat on WhatsApp")}
        className="btn btn-lg btn-primary btn-lg-square back-to-top" style={{ display: "flex", bottom: show ? 90 : 30 }}>
        <i className="fab fa-whatsapp fs-4"></i>
      </a>
      {show && (
        <button className="btn btn-lg btn-dark btn-lg-square back-to-top" style={{ display: "flex" }} aria-label={tr("Back to top")}
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}>
          <i className="bi bi-arrow-up"></i>
        </button>
      )}
    </>
  );
}

export function SiteLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Topbar />
      <Navbar />
      {children}
      <Footer />
      <BackToTop />
    </>
  );
}
