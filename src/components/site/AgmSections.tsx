import { T, Img } from "@/lib/editable";
import { useT } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { SectionTitle } from "@/components/site/Layout";
const award1 = { url: "/media/agm-award-1.jpg" };
const award2 = { url: "/media/agm-award-2.jpg" };
const award3 = { url: "/media/agm-award-3.jpg" };
const award4 = { url: "/media/agm-award-4.jpg" };
const award5 = { url: "/media/agm-award-5.jpg" };
const stage = { url: "/media/agm-stage.jpg" };
const speech = { url: "/media/agm-speech.jpg" };
const book = { url: "/media/alor-pothe-book.jpg" };

// Figures from the DUS AGM-2020 presentation.
const stats = [
  { num: "46", label: "Screening Days", icon: "fa-calendar-check" },
  { num: "3,316", label: "People Examined", icon: "fa-users" },
  { num: "80", label: "Glaucoma Diagnosed", icon: "fa-eye" },
  { num: "187", label: "Glaucoma Suspects", icon: "fa-search" },
];

export function GlaucomaImpact() {
  const tr = useT();
  return (
    <div className="band py-5">
      <div className="container">
        <SectionTitle k="home.glau" kicker="Glaucoma Screening 2014 – 2019" title="Catching The Silent Thief Of Sight" />
        <div className="row g-4 mb-5">
          {stats.map((s) => (
            <div key={s.label} className="col-6 col-lg-3">
              <div className="bg-light text-center p-4 h-100">
                <i className={`fa ${s.icon} fa-2x text-primary mb-3`}></i>
                <h2 className="mb-1"><T d={s.num} /></h2>
                <p className="mb-0"><T d={s.label} /></p>
              </div>
            </div>
          ))}
        </div>
        <p className="small text-muted mt-3 mb-0"><T d={"Our glaucoma screening programme won 2nd prize (2015) and 1st prize (2017)."} /></p>
      </div>
    </div>
  );
}

const gallery = [
  { img: award1.url, alt: "Guest receiving an honour crest at the DUS AGM" },
  { img: award2.url, alt: "Honour crest presented on stage" },
  { img: award3.url, alt: "Handshake while presenting an honour crest" },
  { img: award4.url, alt: "Woman member receiving an honour crest" },
  { img: award5.url, alt: "Young member receiving an honour certificate" },
  { img: speech.url, alt: "Speaker addressing the AGM from the podium" },
];

function AgmSlider() {
  const tr = useT();
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const n = gallery.length;
  const go = (d: number) => setI((x) => (x + d + n) % n);
  useEffect(() => {
    if (paused) return;
    const t = setInterval(() => setI((x) => (x + 1) % n), 5000);
    return () => clearInterval(t);
  }, [paused, n]);
  const [sx, setSx] = useState<number | null>(null);
  return (
    <div className="agm-slider" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="agm-slider-head">
        <div><span className="agm-kicker"><T d={"Moments Of Honour"} /></span><h3><T d={"Gunijon Sommanona Gallery"} /></h3></div>
        <div className="agm-count"><strong><T d={String(i + 1).padStart(2, "0")} /></strong>/<T d={String(n).padStart(2, "0")} /></div>
      </div>
      <div className="agm-stage"
        onTouchStart={(e) => setSx(e.touches[0]!.clientX)}
        onTouchEnd={(e) => { if (sx === null) return; const dx = e.changedTouches[0]!.clientX - sx; if (Math.abs(dx) > 40) go(dx < 0 ? 1 : -1); setSx(null); }}>
        <div className="agm-track" style={{ transform: `translateX(-${i * 100}%)` }}>
          {gallery.map((g, k) => (
            <figure key={g.img} className={`agm-slide ${k === i ? "is-active" : ""}`}>
              <Img src={g.img} alt={tr(g.alt)} loading="lazy" />
              <figcaption><i className="fa fa-award me-2"></i><T d={g.alt} /></figcaption>
            </figure>
          ))}
        </div>
        <button type="button" className="agm-arrow agm-prev" aria-label={tr("Previous photo")} onClick={() => go(-1)}><i className="fa fa-arrow-left"></i></button>
        <button type="button" className="agm-arrow agm-next" aria-label={tr("Next photo")} onClick={() => go(1)}><i className="fa fa-arrow-right"></i></button>
        <span className="agm-progress" key={`${i}-${paused}`} style={{ animationPlayState: paused ? "paused" : "running" }} />
      </div>
      <div className="agm-thumbs">
        {gallery.map((g, k) => (
          <button key={g.img} type="button" aria-label={`Show photo ${k + 1}`} className={`agm-thumb ${k === i ? "is-active" : ""}`} onClick={() => setI(k)}>
            <Img src={g.img} alt="" loading="lazy" />
          </button>
        ))}
      </div>
    </div>
  );
}

export function AgmHighlights() {
  const tr = useT();
  return (
    <div className="agm-band py-5">
      <span className="agm-glow" aria-hidden="true" />
      <div className="container position-relative py-4">
        <div className="row g-5 align-items-center mb-5">
          <div className="col-lg-6">
            <div className="agm-hero-media">
              <span className="agm-frame" aria-hidden="true" />
              <Img src={stage.url} alt={tr("DUS leaders on stage at the annual general meeting")} loading="lazy" />
              <div className="agm-year"><strong><T d={"2020"} /></strong><span><T d={"Annual General Meeting"} /></span></div>
            </div>
          </div>
          <div className="col-lg-6">
            <h4 className="agm-kicker"><T d={"Gunijon Sommanona"} /></h4>
            <h2 className="agm-title"><T d={"Honouring The People Behind Our Work"} /></h2>
            <p className="agm-lead"><T d={"At our Annual General Meeting, DUS honoured doctors, members and well-wishers with crests and certificates for their service to free eye care."} /></p>
            <div className="row g-3 mb-4">
              {[{ n: "2011", t: "Registered" }, { n: "3,316", t: "Eyes screened" }, { n: "3rd", t: "Scholarship year" }].map((x) => (
                <div key={x.t} className="col-4"><div className="agm-stat"><strong><T d={x.n} /></strong><span><T d={x.t} /></span></div></div>
              ))}
            </div>
            <div className="agm-book">
              <Img src={book.url} alt={tr("Cover of the book Alor Pothe 7 Bochor")} loading="lazy" />
              <div>
                <small><T d={"Souvenir Book"} /></small>
                <h5><T d={"“Alor Pothe 7 Bochor”"} /></h5>
                <p className="mb-0"><T d={"Seven years of Dristy Unnayan Sangstha (DUS), Dhaka — Reg. Dhaka-08926, 28-07-2011."} /></p>
              </div>
            </div>
          </div>
        </div>
        <AgmSlider />
      </div>
    </div>
  );
}

export function AgmUpdates() {
  const tr = useT();
  const cards = [
    {
      icon: "fa-virus", title: "Corona (COVID-19) Effects",
      points: ["All bulk surgery stopped from 15 March 2020.", "Friday OPD paused for 3 weeks only.", "Restarted in June 2020 — emergency cases only, on payment."],
    },
    {
      icon: "fa-graduation-cap", title: "Medical Scholarship",
      points: ["Scholarship programme was in its 3rd year.", "Payments made up to June 2021."],
    },
    {
      icon: "fa-user-md", title: "Seminar — 12 July 2019",
      points: ["Eye health seminar with Bodiul Islam and SM Ataur Rahman."],
    },
  ];
  return (
    <div className="band py-5">
      <div className="container">
        <SectionTitle k="home.upd" kicker="Updates From AGM 2020" title="What We Reported In 2020" />
        <div className="row g-4">
          {cards.map((c) => (
            <div key={c.title} className="col-md-6 col-lg-4">
              <div className="bg-light p-4 h-100">
                <i className={`fa ${c.icon} fa-2x text-primary mb-3`}></i>
                <h4 className="mb-3"><T d={c.title} /></h4>
                {c.points.map((p) => (<p key={p} className="mb-2"><i className="fa fa-check text-primary me-2"></i><T d={p} /></p>))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

const pNurunnabi = { url: "/media/people-nurunnabi.jpg" };
const pShakhawat = { url: "/media/people-shakhawat.jpg" };
const pAbuTaher = { url: "/media/people-abu-taher.jpg" };
const pTalita = { url: "/media/people-talita.jpg" };
const pTalitaFamily = { url: "/media/people-talita-family.jpg" };
const pZahidFamily = { url: "/media/people-zahid-family.jpg" };
const pBodiul = { url: "/media/people-bodiul.jpg" };

export function AgmPeople() {
  const tr = useT();
  const awardees = [
    { img: pNurunnabi.url, name: "Nurun Nabi Chowdhury", role: "General Council Member, DUS Dhaka", from: "Kanchanpur, Mithamoin, Kishoreganj", why: "For skilful and successful patient management at DUS eye camps." },
    { img: pShakhawat.url, name: "Shakhawat Hossain Piplu", role: "Executive Council Member, DUS Dhaka", from: "Ashtagram Sadar, Kishoreganj", why: "For bringing eye-camp patients to Dhaka for surgery and back, and all related work." },
    { img: pAbuTaher.url, name: "Abu Taher Santu", role: "Finance Secretary, DUS Dhaka", from: "DUS Dhaka", why: "For special contribution to the DUS glaucoma screening programme." },
  ];
  return (
    <div className="container py-5">
      <SectionTitle k="home.people" kicker="Drishti Sommanona 2018" title="People We Are Proud Of" />
      <div className="row g-4 mb-5">
        {awardees.map((a) => (
          <div key={a.name} className="col-md-6 col-lg-4">
            <div className="agm-person h-100">
              <div className="agm-person-photo"><Img src={a.img} alt={`Portrait of ${a.name}`} loading="lazy" /></div>
              <div className="agm-person-body">
                <small><i className="fa fa-award me-1"></i><T d={"Drishti Sommanona 2018"} /></small>
                <h4><T d={a.name} /></h4>
                <p className="agm-person-role"><T d={a.role} /></p>
                <p className="mb-2"><T d={a.why} /></p>
                <p className="agm-person-from mb-0"><i className="fa fa-map-marker-alt me-1"></i><T d={a.from} /></p>
              </div>
            </div>
          </div>
        ))}
      </div>
      <div className="row g-4">
        <div className="col-lg-6">
          <div className="agm-story h-100">
            <div className="agm-story-head">
              <Img src={pTalita.url} alt={tr("Talita Yahin Chowdhury in graduation gown")} loading="lazy" />
              <div><small><T d={"Pride Of Kishoreganj"} /></small><h4><T d={"Talita Yahin Chowdhury"} /></h4></div>
            </div>
            <p><T d={"Completed her MSc in Biochemistry & Molecular Biology at the University of Dhaka and joined the same department as a lecturer in 2018. Congratulations from the whole DUS family."} /></p>
            <p className="mb-3"><T d={"Her father, Prof. Dr. Sohel Reza Chowdhury, is Vice Chairman of DUS and her mother is Prof. Dr. Tuhin Haque. Both work at the National Heart Foundation, Mirpur."} /></p>
            <Img className="agm-story-img" src={pTalitaFamily.url} alt={tr("Talita with her parents")} loading="lazy" />
          </div>
        </div>
        <div className="col-lg-6">
          <div className="agm-story h-100">
            <div className="agm-story-head">
              <span className="agm-story-icon"><i className="fa fa-graduation-cap"></i></span>
              <div><small><T d={"Drishti Medical Scholarship"} /></small><h4><T d={"Md. Zahid Hasan"} /></h4></div>
            </div>
            <p className="mb-3"><T d={"A son of a poor farming family, Zahid is studying medicine with support from the Drishti Medical Scholarship — in its 3rd year at AGM 2020, with payments made up to June 2021."} /></p>
            <Img className="agm-story-img mb-3" src={pZahidFamily.url} alt={tr("Zahid Hasan with his family")} loading="lazy" />
            <div className="agm-story-head mb-0">
              <Img src={pBodiul.url} alt={tr("Portrait of Bodiul Islam")} loading="lazy" />
              <div><small><T d={"12 July 2019"} /></small><h4><T d={"Bodiul Islam"} /></h4><p className="mb-0"><T d={"Remembered with Nurun Nabi Chowdhury and SM Ataur Rahman."} /></p></div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// From the DUS AGM-2025 invitation poster.
export function Agm2025() {
  const tr = useT();
  const facts = [
    { icon: "fa-calendar-alt", label: "Date", value: "Saturday, 26 July 2025" },
    { icon: "fa-clock", label: "Time", value: "7:00 PM" },
    { icon: "fa-map-marker-alt", label: "Venue", value: "The Buffet Stories, Imperial Amin Center, House #54, Dhanmondi 10/A, Dhaka" },
  ];
  return (
    <div className="agm-band py-5" id="agm-2025">
      <span className="agm-glow" aria-hidden="true" />
      <div className="container position-relative py-4">
        <div className="row g-5 align-items-center">
          <div className="col-lg-5">
            <div className="agm-hero-media">
              <span className="agm-frame" aria-hidden="true" />
              <Img src="/media/people-abdul-wadud.jpg" alt={tr("Abdul Wadud Chowdhury, Chairman of DUS Dhaka")} />
              <div className="agm-year"><strong><T d={"2025"} /></strong><span><T d={"Annual General Meeting"} /></span></div>
            </div>
          </div>
          <div className="col-lg-7">
            <h4 className="agm-kicker"><T d={"Barshik Sadharan Sabha 2025"} /></h4>
            <h2 className="agm-title"><T d={"Annual General Meeting 2025"} /></h2>
            <p className="agm-lead"><T d={"Dristy Unnayan Sangstha (DUS) Dhaka invited all members and well-wishers to its Annual General Meeting 2025 — Unite For Sight."} /></p>
            <div className="agm-book mb-4">
              <div>
                <small><T d={"Chairman, DUS Dhaka"} /></small>
                <h5><T d={"Engineer Abdul Wadud Chowdhury"} /></h5>
                <p className="mb-0"><T d={"Leading DUS in giving free eye care to poor and needy people."} /></p>
              </div>
            </div>
            <div className="row g-3 mb-4">
              {facts.map((f) => (
                <div key={f.label} className={f.label === "Venue" ? "col-12" : "col-sm-6"}>
                  <div className="agm-stat">
                    <span><i className={`fa ${f.icon} me-2`} /><T d={f.label} /></span>
                    <strong style={{ fontSize: f.label === "Venue" ? "1.25rem" : undefined }}><T d={f.value} /></strong>
                  </div>
                </div>
              ))}
            </div>
            <a className="btn btn-primary py-3 px-5" href="/media/agm-2025-poster.jpg" target="_blank" rel="noopener"><T d={"View Invitation Poster"} /></a>
          </div>
        </div>
      </div>
    </div>
  );
}
