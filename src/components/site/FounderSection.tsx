import { T, Img } from "@/lib/editable";
import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";

// Put the founder's real photo at public/media/people-shaheen.jpg and set this
// to "/media/people-shaheen.jpg" — the nameplate below is replaced by the photo.
const founderPhoto: string | null = "/media/people-shaheen.jpg";

const credentials = [
  { icon: "fa-user-md", title: "MBBS, DO, FCPS (Eye)", text: "Fellow in Cornea — Eye Specialist & Phaco Surgeon" },
  { icon: "fa-university", title: "Professor of Ophthalmology", text: "Dhaka National Medical College & Hospital, Johnson Road, Dhaka" },
  { icon: "fa-hospital", title: "Chamber: Harun Eye Foundation Hospital", text: "House 12/A, Road 5, Room 403, Dhanmondi, Dhaka-1205 · 5:30 PM – 8:30 PM · Serial: 01971-150748" },
  { icon: "fa-procedures", title: "Free cataract operations at", text: "DUS Eye Hospital (Mohammadpur), Lions Eye Hospital (Agargaon) and Dr. Sahid Eye Hospital (Habiganj)" },
  { icon: "fa-envelope", title: "Contact", text: "shaheen270@gmail.com · 01711-150748" },
];

const stats = [
  { n: "2010", t: "DUS founded" },
  { n: "26,695", t: "Patients reported · July 2019" },
  { n: "29", t: "Camps reported · July 2019" },
];

export function FounderFeature() {
  const tr = useT();
  return (
    <section className="fnd-band py-5" id="founder">
      <span className="fnd-glow" aria-hidden="true" />
      <span className="fnd-grid" aria-hidden="true" />
      <div className="container position-relative py-4">
        <div className="fnd-inner">
          <div className="fnd-portrait">
            <span className="fnd-portrait-frame" aria-hidden="true" />
            <div className="fnd-card">
              <span className="fnd-word" aria-hidden="true"><T d={"Founder"} /></span>
              {founderPhoto ? (
                <Img src={founderPhoto} alt={tr("Prof. Dr. Md. Shaheen Reza Chowdhury, Founder of DUS Dhaka")} />
              ) : (
                <>
                  <span className="fnd-medal"><i className="fa fa-user-md"></i></span>
                  <span className="fnd-card-name"><T d={"Dr. Md. Shaheen"} /><br /><T d={"Reza Chowdhury"} /></span>
                  <span className="fnd-card-role"><T d={"Founder & Executive Director"} /></span>
                </>
              )}
            </div>
            <div className="fnd-badge"><strong><T d={"2010"} /></strong><span><T d={"DUS founded"} /></span></div>
          </div>

          <div>
            <span className="fnd-kicker"><T d={"The Founder"} /></span>
            <h2 className="fnd-name"><T d={"Prof. Dr. Md. Shaheen Reza Chowdhury"} /></h2>
            <p className="fnd-role"><T d={"Founder & Executive Director, DUS Dhaka"} /></p>
            <p className="fnd-lead">
              <T d={"Eye surgeon Prof. Dr. Md. Shaheen Reza Chowdhury founded Dristy Unnayan Sangstha (DUS) Dhaka so that a poor family would not have to give up a mother's or a father's sight for the cost of an operation. He has led the organisation's free eye camps, the Anwar Hossain Free Friday OPD and the free cataract surgery programme ever since."} />
            </p>

            <div className="fnd-creds">
              {credentials.map((c) => (
                <div key={c.title} className="fnd-cred">
                  <i className={`fa ${c.icon}`}></i>
                  <div>
                    <strong><T d={c.title} /></strong>
                    <span><T d={c.text} /></span>
                  </div>
                </div>
              ))}
            </div>

            <div className="fnd-quote">
              <i className="fa fa-quote-left fnd-quote-mark"></i>
              <T d={"Unite For Sight — no one should lose their sight for lack of money."} />
            </div>

            <div className="fnd-stats">
              {stats.map((s) => (
                <div key={s.t} className="fnd-stat"><strong><T d={s.n} /></strong><span><T d={s.t} /></span></div>
              ))}
            </div>

            <div className="d-flex flex-wrap gap-3">
              <Link className="btn btn-primary py-3 px-5" to="/contact"><T d={"Contact Us"} /></Link>
              <Link className="btn fnd-ghost py-3 px-4" to="/journey"><T d={"Our Journey"} /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function FounderStrip() {
  const tr = useT();
  return (
    <section className="fnd-strip py-4">
      <span className="fnd-glow" aria-hidden="true" />
      <div className="container position-relative">
        <div className="fnd-strip-inner">
          <span className="fnd-strip-medal" style={{ overflow: "hidden" }}><Img src="/media/people-shaheen.jpg" alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} /></span>
          <div className="fnd-strip-text">
            <small><T d={"Founder & Executive Director"} /></small>
            <h3><T d={"Prof. Dr. Md. Shaheen Reza Chowdhury"} /></h3>
            <p><T d={"Professor of Ophthalmology and phaco surgeon. Founder & Executive Director of DUS, founded in 2010 and registered in 2011, providing free eye care for poor patients."} /></p>
          </div>
          <Link className="btn fnd-strip-btn py-3 px-4" to="/about" hash="founder">
            <span><T d={"Read About Our Founder"} /></span><i className="fa fa-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
