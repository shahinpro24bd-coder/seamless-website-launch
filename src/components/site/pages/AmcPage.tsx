import { T } from "@/lib/editable";
import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { PageHeader, SectionTitle } from "@/components/site/Layout";
import { CtaBanner } from "@/components/site/Sections";
import { realPhotos } from "@/lib/verified-reports";
const amcImg = realPhotos.itnaScreening.image;


const plans = [
  { icon: "fa-hospital", name: "DUS Eye Hospital", for: "House 4, Road 4, Block B, Chand Uddan (3rd floor), Mohammadpur, Dhaka-1207.", items: ["Free cataract surgery with lens", "Pre-operation check-up", "Follow-up care", "Mobile: 01941-431532 (Naim)"] },
  { icon: "fa-clinic-medical", name: "Lions Eye Hospital", for: "Lions Tower, 3/C Begum Rokeya Sarani, Agargaon, Dhaka-1207.", items: ["Free cataract surgery with lens", "Lions rate since 2012", "Experienced surgeons", "Mobile: 01303-256467 (Mostafiz)"] },
  { icon: "fa-eye", name: "Dr. Sahid Eye Hospital", for: "Old Hospital Road, Habiganj-3300.", items: ["Free cataract surgery with lens", "Serving Sylhet region patients", "Follow-up care", "Mobile: 01777-437667 (Nahid)"] },
];

export function AmcPage() {
  const tr = useT();
  return (
    <>
      <PageHeader title="Free Surgery" crumb="Free Cataract Surgery" image={amcImg} />
      <div className="band py-5">
        <div className="container">
          <SectionTitle kicker="Funded By Dutch-Bangla Bank PLC" title="Free Cataract Surgery With Lens" />
          <p className="text-center mx-auto mb-5" style={{ maxWidth: 800 }}>
            {tr("With funding from Dutch-Bangla Bank PLC, poor patients get cataract surgery with lens completely free. To register, bring: 1) original NID and one photocopy, 2) one passport-size photo, 3) two mobile numbers. Surgery is done at any of our three partner hospitals below.")}
          </p>
          <div className="row g-4 pt-4">
            {plans.map((p) => (
              <div key={p.name} className="col-lg-4" style={{ marginTop: 70 }}>
                <div className="fact-item text-center bg-light h-100 p-5 pt-0">
                  <div className="fact-icon"><i className={`fa ${p.icon} fa-3x`}></i></div>
                  <h3 className="mb-2"><T d={p.name} /></h3>
                  <p className="text-primary mb-4"><T d={p.for} /></p>
                  {p.items.map((it) => (
                    <p key={it} className="text-start"><i className="fa fa-check text-primary me-3"></i><T d={it} /></p>
                  ))}
                  <Link to="/contact" className="btn btn-primary py-3 px-5 mt-3"><T d={"Apply For Surgery"} /></Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
      <CtaBanner title="Apply For Free Cataract Surgery" text="Call 01611-150748 or come to our Friday OPD with your NID, a passport photo and two mobile numbers." button="Apply Now" />
    </>
  );
}
