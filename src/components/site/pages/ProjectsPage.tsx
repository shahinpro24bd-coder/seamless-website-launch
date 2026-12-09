import { T, Img } from "@/lib/editable";
import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { useState } from "react";
import { services } from "@/lib/site";
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { CtaBanner } from "@/components/site/Sections";
import { realPhotos } from "@/lib/verified-reports";
const hero3 = realPhotos.kishoreganj.image;


// Category showcase until verified project details are supplied.
const categories = services.map((s, n) => ({
  ...s,
  property: ["Villages & Dhaka", "Partner Eye Hospitals", "Camps & OPD", "Bhuter Goli Office", "Schools in Dhaka", "Dhaka National Medical College"][n] ?? "Bangladesh",
  sector: [1, 2, 3].includes(n) ? "Treatment" : "Community",
}));
const filters = ["All", "Treatment", "Community"] as const;

export function ProjectsPage() {
  const tr = useT();
  const [filter, setFilter] = useState<(typeof filters)[number]>("All");
  const shown = filter === "All" ? categories : categories.filter((c) => c.sector === filter);
  return (
    <>
      <PageHeader title="Activities" crumb="Activities" image={hero3} />
      <div className="band py-5">
        <div className="container">
          <SectionTitle kicker="Our Activities" title="What We Have Done For Sight" />
          <p className="text-center mx-auto mb-5" style={{ maxWidth: 800 }}>
            <T d={"Dristy Unnayan Sangstha runs free eye camps, a weekly Friday OPD, free cataract operations, glaucoma screening, school sight testing, seminars and scholarships. Even during COVID-19 (2020) we kept treating emergency cases."} />
          </p>
          <div className="pj-filters" role="tablist">
            {filters.map((f) => (
              <button key={f} type="button" role="tab" aria-selected={filter === f}
                className={`pj-filter ${filter === f ? "is-active" : ""}`} onClick={() => setFilter(f)}>
                <T d={f} /><span>{f === "All" ? categories.length : categories.filter((c) => c.sector === f).length}</span>
              </button>
            ))}
          </div>
          <div className="pj-grid">
            {shown.map((c, i) => (
              <article key={c.slug} className="pj-card">
                <div className="pj-media">
                  <Img src={c.image} alt={c.imageAlt} />
                  <span className="pj-shade" aria-hidden="true" />
                  <span className="pj-chip"><i className={`fa ${c.icon}`}></i><T d={c.sector} /></span>
                  <span className="pj-num"><T d={String(i + 1).padStart(2, "0")} /></span>
                  <Link to="/services/$slug" params={{ slug: c.slug }} className="pj-zoom" aria-label={`View ${c.title}`}>
                    <i className="fa fa-arrow-right"></i>
                  </Link>
                  <div className="pj-overlay-title">
                    <span><T d={c.property} /></span>
                    <h3><T d={c.title} /></h3>
                  </div>
                </div>
                <div className="pj-body">
                  <div className="pj-meta">
                    <div><small><T d={"Where"} /></small><strong><T d={c.property} /></strong></div>
                    <div><small><T d={"Location"} /></small><strong><T d={"Bangladesh"} /></strong></div>
                  </div>
                  <div className="pj-scope">
                    {c.items.slice(0, 3).map((it) => <span key={it}><T d={it} /></span>)}
                  </div>
                  <Link to="/services/$slug" params={{ slug: c.slug }} className="pj-link">
                    <T d={"View Service"} /> <i className="fa fa-long-arrow-alt-right"></i>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
      <CtaBanner title="Support Our Work" text="Become a member, volunteer or donor and help us restore sight to more people." button="Get Involved" />
    </>
  );
}
