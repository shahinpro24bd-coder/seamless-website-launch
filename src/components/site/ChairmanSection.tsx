import { T, Img } from "@/lib/editable";
import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";

// Same treatment as the founder feature (src/components/site/FounderSection.tsx):
// identical fnd-* classes, only the text and the photo differ.
const chairmanPhoto = "/media/people-abdul-wadud.jpg";

const credentials = [
  { icon: "fa-user-tie", title: "Chairman, DUS Dhaka", text: "Engineer Abdul Wadud Chowdhury — identified as DUS Chairman in DMP News (2022), NewsBangla24 (2025) and Dainik Bangla (2026)" },
  { icon: "fa-calendar-check", title: "Chairs AGM 2025", text: "Barshik Sadharan Sabha 2025 · Saturday 26 July 2025 · 7:00 PM" },
  { icon: "fa-chalkboard-teacher", title: "Mithamoin workshop · October 2026", text: "Chaired the HBB-supported primary eye-care skills workshop on 10 October 2026; the founder was chief trainer" },
  { icon: "fa-eye", title: "DUS–PUNAK camp · November 2022", text: "Chaired the 26 November 2022 Rajarbag camp, where ten doctors treated more than 250 patients" },
  { icon: "fa-users", title: "Executive Council", text: "Named as Chairman in the government-approved eleven-member executive council for 2018–2020" },
];

const stats = [
  { n: "11", t: "Council members · 2018–2020" },
  { n: "2025", t: "AGM invitation year" },
  { n: "2011", t: "DUS registered" },
];

export function ChairmanFeature() {
  const tr = useT();
  return (
    <section className="fnd-band py-5" id="chairman">
      <span className="fnd-glow" aria-hidden="true" />
      <span className="fnd-grid" aria-hidden="true" />
      <div className="container position-relative py-4">
        <div className="fnd-inner">
          <div className="fnd-portrait">
            <span className="fnd-portrait-frame" aria-hidden="true" />
            <div className="fnd-card">
              <span className="fnd-word" aria-hidden="true"><T d={"Chairman"} /></span>
              <Img src={chairmanPhoto} alt={tr("Abdul Wadud Chowdhury, Chairman of DUS Dhaka")} />
            </div>
            <div className="fnd-badge"><strong><T d={"2025"} /></strong><span><T d={"AGM invitation"} /></span></div>
          </div>

          <div>
            <span className="fnd-kicker"><T d={"The Chairman"} /></span>
            <h2 className="fnd-name"><T d={"Engineer Abdul Wadud Chowdhury"} /></h2>
            <p className="fnd-role"><T d={"Chairman, DUS Dhaka"} /></p>
            <p className="fnd-lead">
              <T d={"Engineer Abdul Wadud Chowdhury chairs Dristy Unnayan Sangstha (DUS) Dhaka. News reports document his leadership at the DUS–PUNAK eye camp in 2022 and the HBB-supported primary eye-care workshop in Mithamoin in 2026, working alongside the founder to extend care and awareness to communities."} />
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
              <Link className="btn btn-primary py-3 px-5" to="/contact"><T d={"Contact The Office"} /></Link>
              <Link className="btn fnd-ghost py-3 px-4" to="/journey" hash="agm-2025"><T d={"AGM 2025"} /></Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function ChairmanStrip() {
  const tr = useT();
  return (
    <section className="fnd-strip py-4">
      <span className="fnd-glow" aria-hidden="true" />
      <div className="container position-relative">
        <div className="fnd-strip-inner">
          <span className="fnd-strip-medal" style={{ overflow: "hidden" }}>
            <Img src={chairmanPhoto} alt="" style={{ width: "100%", height: "100%", objectFit: "cover" }} />
          </span>
          <div className="fnd-strip-text">
            <small><T d={"Chairman"} /></small>
            <h3><T d={"Engineer Abdul Wadud Chowdhury"} /></h3>
            <p><T d={"Chairs DUS and its Annual General Meetings, guiding the free eye care work for poor patients."} /></p>
          </div>
          <Link className="btn fnd-strip-btn py-3 px-4" to="/about" hash="chairman">
            <span><T d={"Read About Our Chairman"} /></span><i className="fa fa-arrow-right ms-2"></i>
          </Link>
        </div>
      </div>
    </section>
  );
}
