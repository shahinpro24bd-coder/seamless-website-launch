import { T, Img } from "@/lib/editable";
import { useT } from "@/lib/i18n";
import { Link } from "@tanstack/react-router";
import { PageHeader } from "@/components/site/Layout";
import { CtaBanner } from "@/components/site/Sections";
import { realPhotos } from "@/lib/verified-reports";
const buildings = realPhotos.itna.image;
const imgRes = realPhotos.examination.image;
const imgCom = realPhotos.ashtagram.image;
const imgFit = realPhotos.child.image;
const imgFm = realPhotos.mithamoinCamp.image;
const imgMc = realPhotos.certificate.image;


const list = [
  { img: imgRes, tag: "Dhaka · Slums", icon: "fa-home", title: "Poor & Needy Families", text: "Free check-ups and treatment for families who cannot afford an eye doctor." },
  { img: imgCom, tag: "Cataract · Glaucoma", icon: "fa-user", title: "Elderly People", text: "Cataract surgery and glaucoma screening for older people losing their sight." },
  { img: imgFit, tag: "Schools · Students", icon: "fa-child", title: "School Children", text: "Vision testing so every child can see the board and learn well." },
  { img: imgFm, tag: "Villages · Camps", icon: "fa-campground", title: "Rural Communities", text: "Free eye camps for villagers far from any eye hospital." },
  { img: imgMc, tag: "Medical · Engineering", icon: "fa-graduation-cap", title: "Meritorious Students", text: "Scholarships and seminars for medical and engineering students." },
];

export function IndustriesPage() {
  const tr = useT();
  return (
    <>
      <PageHeader title="Who We Serve" crumb="Who We Serve" image={buildings} />
      <section className="ind-section">
        <span className="ind-grid-bg" aria-hidden="true" />
        <div className="container position-relative">
          <div className="ind-head">
            <div>
              <span className="ind-kicker"><T d={"Who We Serve"} /></span>
              <h2 className="ind-title"><T d={"Free Eye Care For"} /> <em><T d={"Those Who Need It"} /></em></h2>
            </div>
            <p className="ind-lead"><T d={"From Dhaka slums to village schools, we take eye care to people who would otherwise go without it."} /></p>
          </div>
          <div className="ind-bento">
            {list.map((l, i) => (
              <article key={l.title} className={`ind-card ind-card--${i + 1}`}>
                <Img src={l.img} alt={l.title} className="ind-img" />
                <span className="ind-shade" aria-hidden="true" />
                <span className="ind-num"><T d={String(i + 1).padStart(2, "0")} /></span>
                <div className="ind-body">
                  <span className="ind-icon"><i className={`fa ${l.icon}`}></i></span>
                  <span className="ind-tag"><T d={l.tag} /></span>
                  <h3 className="ind-card-title"><T d={l.title} /></h3>
                  <p className="ind-text"><T d={l.text} /></p>
                </div>
                <span className="ind-corner" aria-hidden="true" />
              </article>
            ))}
            <Link to="/contact" className="ind-card ind-card--cta">
              <span className="ind-kicker"><T d={"Not listed?"} /></span>
              <h3 className="ind-card-title"><T d={"Need help for someone?"} /></h3>
              <span className="ind-cta-btn"><T d={"Get in touch"} /> <i className="fa fa-arrow-right"></i></span>
            </Link>
          </div>
        </div>
      </section>
      <CtaBanner title="Know Someone Who Needs Eye Care?" text="Bring them to our Free Friday OPD or call us — we will help them get free treatment." button="Contact Us" />
    </>
  );
}
