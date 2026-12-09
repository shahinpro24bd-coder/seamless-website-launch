import { T, Img } from "@/lib/editable";
import { useT } from "@/lib/i18n";
const p1 = { url: "/media/agm-2020-record-170148.jpg" };
const p2 = { url: "/media/agm-2020-record-170149.jpg" };
const p3 = { url: "/media/agm-2020-record-170415.jpg" };
const p4 = { url: "/media/agm-2020-record-170418.jpg" };
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { Agm2025 } from "@/components/site/AgmSections";
import { realPhotos } from "@/lib/verified-reports";
const hero2 = "/media/agm-stage.jpg";


const opdYears = [
  { year: "Jul 2014 – Jun 2015", fridays: 49, patients: 397 },
  { year: "Jul 2015 – Jun 2016", fridays: 47, patients: 474 },
  { year: "Jul 2016 – Jun 2017", fridays: 47, patients: 588 },
  { year: "Jul 2017 – Jun 2018", fridays: 41, patients: 597 },
];
const maxP = Math.max(...opdYears.map((y) => y.patients));
const totalP = opdYears.reduce((a, y) => a + y.patients, 0);

const opdTimeline = [
  { date: "1 Nov 2013", text: "Eye instruments donated by Saiyeed Ahmed Memorial Foundation." },
  { date: "6 Dec 2013", text: "DUS Free Friday Eye OPD (9 AM – 12 PM) starts as Nasimul Hasan Chowdhury DUS OPD, inaugurated by Advisor Syeed Milky." },
  { date: "1 Jul 2014", text: "OPD continues as the Anwar Hossain Free Friday OPD." },
  { date: "15 Mar 2020", text: "COVID-19: all bulk surgery stopped; OPD paused for 3 weeks." },
  { date: "Jun 2020", text: "Restarted for emergency cases." },
];

const partners: { name: string; icon: string; steps: [string, string][] }[] = [
  { name: "Lions Eye Hospital (LEH)", icon: "fa-clinic-medical", steps: [
    ["5 Dec 2012", "Lions rate applied and approved"],
    ["30 Apr 2018", "Lions rate renewed"],
    ["22 Oct 2018 – 2 Jan 2019", "Hospital permission with Dutch-Bangla Bank"],
    ["8 Feb 2019", "Dutch-Bangla Bank eye camps start"],
    ["11 Feb 2019", "Operations start"],
    ["16 Mar 2020", "Stopped for COVID-19"],
    ["19 Oct 2021", "Restarted after COVID"],
  ] },
  { name: "Dhaka Community Hospital (DCH)", icon: "fa-hospital", steps: [
    ["29 Oct 2019", "Application submitted"],
    ["1 Nov 2019", "Hospital permission received"],
    ["14 Nov 2019", "Operations start"],
    ["19 Mar 2020", "Stopped for COVID-19"],
    ["30 Jan 2021", "Restarted after COVID"],
  ] },
  { name: "Dutch-Bangla Bank PLC (DBBL)", icon: "fa-university", steps: [
    ["12 Aug 2018", "DUS applies for support"],
    ["15 Oct 2018", "Permission granted"],
    ["1 Nov 2018", "Agreement (deed) signed"],
    ["6 May 2019", "DUS bank account opened at DBBL Dhanmondi branch"],
    ["24 Jan 2021", "Support restarted after COVID"],
  ] },
];

const photos = [p1, p3, p2, p4];

export function JourneyPage() {
  const tr = useT();
  return (
    <>
      <PageHeader title="Our Journey" crumb="Our Journey" image={hero2} />

      <div className="band py-5">
        <div className="container">
          <SectionTitle kicker="Free Friday OPD" title="Patients Seen Every Friday" />
          <div className="row g-5 align-items-start">
            <div className="col-lg-5">
              {opdTimeline.map((t) => (
                <div key={t.date} className="d-flex mb-4">
                  <div className="flex-shrink-0 btn-lg-square bg-primary text-white me-3" style={{ width: 48, height: 48, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    <i className="fa fa-calendar-check" />
                  </div>
                  <div><h5 className="mb-1"><T d={t.date} /></h5><p className="mb-0"><T d={t.text} /></p></div>
                </div>
              ))}
            </div>
            <div className="col-lg-7">
              <div className="bg-light p-4 p-md-5">
                <h4 className="mb-1"><T d={totalP.toLocaleString("en-US")} /> <T d={"patients in 4 years"} /></h4>
                <p className="mb-4 text-muted"><T d={"From our weekly OPD records (July 2014 – June 2018)."} /></p>
                {opdYears.map((y) => (
                  <div key={y.year} className="mb-4">
                    <div className="d-flex justify-content-between mb-1">
                      <strong><T d={y.year} /></strong>
                      <span><T d={String(y.patients)} /> <T d={"patients"} /> · <T d={String(y.fridays)} /> <T d={"Fridays"} /></span>
                    </div>
                    <div style={{ height: 14, background: "#e5e5e5" }}>
                      <div className="bg-primary" style={{ height: "100%", width: `${(y.patients / maxP) * 100}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="band py-5 bg-light">
        <div className="container">
          <SectionTitle kicker="Hospital & Bank Partners" title="How Our Partnerships Grew" />
          <div className="row g-4">
            {partners.map((p) => (
              <div key={p.name} className="col-lg-4">
                <div className="bg-white h-100 p-4 shadow-sm">
                  <i className={`fa ${p.icon} fa-2x text-primary mb-3`} />
                  <h4 className="mb-4"><T d={p.name} /></h4>
                  <ul className="list-unstyled mb-0" style={{ borderLeft: "3px solid var(--bs-primary, #FDA12B)", paddingLeft: 16 }}>
                    {p.steps.map(([d, text]) => (
                      <li key={d + text} className="mb-3">
                        <small className="text-primary fw-bold d-block"><T d={d} /></small>
                        <T d={text} />
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="band py-5">
        <div className="container">
          <SectionTitle kicker="AGM 2020" title="AGM Records — 9 August 2020" />
          <div className="row g-3">
            {photos.map((ph, i) => (
              <div key={ph.url} className="col-md-6 col-lg-3">
                <Img src={ph.url} alt={`DUS AGM 2020 record page ${i + 1}`} loading="lazy" className="w-100" style={{ aspectRatio: "4 / 3", objectFit: "cover" }} />
              </div>
            ))}
          </div>
        </div>
      </div>
      <Agm2025 />
    </>
  );
}
