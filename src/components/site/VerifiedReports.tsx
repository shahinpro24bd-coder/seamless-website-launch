import { T, Img } from "@/lib/editable";
import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { SectionTitle } from "./Layout";
import { realPhotos, verifiedReports } from "@/lib/verified-reports";

export function VerifiedReports({ full = false, showPhotos = true }: { full?: boolean; showPhotos?: boolean }) {
  const tr = useT();
  const reports = full ? verifiedReports : verifiedReports.filter((r) => ["mithamoin-2026", "ashtagram-2025", "itna-2025"].includes(r.id));
  return (
    <section className="band py-5" id="news">
      <div className="container">
        <SectionTitle kicker="DUS In The News" title="Eye Care In Action — 2017 To 2026" />
        <div className="row g-4">
          {reports.map((report) => {
            const photo = showPhotos && report.photo ? realPhotos[report.photo] : undefined;
            return (
              <div className="col-md-6 col-lg-4" key={report.id}>
                <article className="agm-story h-100">
                  {photo && <a href={photo.image} target="_blank" rel="noopener noreferrer" aria-label={`View photograph: ${photo.alt}`}><Img src={photo.image} alt={tr(photo.alt)} className="agm-story-img mb-3" loading="lazy" /></a>}
                  <div className="agm-story-head">
                    <div><small><T d={report.source} /> · <T d={report.date} /></small><h4><T d={report.title} /></h4></div>
                  </div>
                  <p><T d={report.summary} /></p>
                  <ul className="list-unstyled mb-3">
                    {report.metrics.map((metric) => <li key={metric.label}><strong><T d={metric.value} /></strong> — <T d={metric.label} /></li>)}
                  </ul>
                  {photo && <p className="small mb-3"><T d={"Photo:"} /> <T d={photo.credit} /></p>}
                  <a className="btn btn-primary py-2 px-4" href={report.url} target="_blank" rel="noopener noreferrer"><T d={"Read Original Report"} /> <i className="fa fa-external-link-alt ms-2" /></a>
                </article>
              </div>
            );
          })}
        </div>
        {!full && <div className="text-center mt-4"><Link className="btn btn-primary py-3 px-5" to="/about" hash="news"><T d={"All DUS Reports"} /> <i className="fa fa-arrow-right ms-2" /></Link></div>}
      </div>
    </section>
  );
}

// Gallery skips photos already shown elsewhere on the same page.
export function RealPhotoGallery({ exclude = [] }: { exclude?: string[] }) {
  const tr = useT();
  const used = new Set([...exclude, ...verifiedReports.flatMap((r) => (r.photo ? [realPhotos[r.photo].image] : []))]);
  const photos = Object.values(realPhotos).filter((photo) => !used.has(photo.image));
  if (photos.length === 0) return null;
  return (
    <section className="band py-5" id="real-photos">
      <div className="container">
        <SectionTitle kicker="From The Field" title="DUS Camps, Patients & Community Training" />
        <div className="row g-4">
          {photos.map((photo) => (
            <figure className="col-md-6 col-lg-4 mb-0" key={photo.image}>
              <a href={photo.image} target="_blank" rel="noopener noreferrer" aria-label={`View photograph: ${photo.alt}`}><Img className="img-fluid w-100" src={photo.image} alt={tr(photo.alt)} loading="lazy" /></a>
              <figcaption className="pt-3"><p className="mb-1"><T d={photo.alt} /></p><small><T d={photo.date} /> · <T d={"Photo:"} /> <a href={photo.url} target="_blank" rel="noopener noreferrer"><T d={photo.credit} /> <i className="fa fa-external-link-alt" /></a></small></figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
