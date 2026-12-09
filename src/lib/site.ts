import { realPhotos } from "@/lib/verified-reports";
const hvac = realPhotos.mithamoinCamp.image;
const electrical = realPhotos.itnaScreening.image;
const plumbing = realPhotos.baniachong.image;
const maintenance = realPhotos.clinic.image;
const amc = realPhotos.certificate.image;
const vrf = realPhotos.session.image;

export const company = {
  name: "Dristy Unnayan Sangstha (DUS) Dhaka",
  short: "DUS",
  phone: "01611-150748",
  phoneHref: "tel:+8801611150748",
  whatsappHref: "https://wa.me/8801611150748",
  email: "dristyunnayan@gmail.com",
  address: "4, Circular Road, Bhuter Goli, Kalabagan, Dhaka",
  hours: "Free Friday OPD: 9:00 AM – 12:00 PM",
};

export type Service = {
  slug: string;
  title: string;
  icon: string;
  image: string;
  imageAlt: string;
  summary: string;
  items: string[];
  cta: string;
};

export const services: Service[] = [
  {
    slug: "free-eye-camp",
    title: "Free Eye Treatment Camps",
    icon: "fa-campground",
    image: hvac,
    imageAlt: realPhotos.mithamoinCamp.alt,
    summary: "Free eye check-up camps for people who cannot afford treatment — in Dhaka and in villages across Bangladesh.",
    items: [
      "Free eye examination by eye specialists",
      "Vision testing and refraction",
      "Free medicine and eye drops",
      "Spectacles for those in need",
      "Cataract patients selected for free surgery",
      "Camps held with partner organisations",
    ],
    cta: "Join Our Next Camp",
  },
  {
    slug: "cataract-surgery",
    title: "Free Cataract Surgery",
    icon: "fa-eye",
    image: electrical,
    imageAlt: realPhotos.itnaScreening.alt,
    summary: "Free cataract operations with lens, supported by Dutch-Bangla Bank PLC and our partner eye hospitals.",
    items: [
      "Free cataract operation with lens (IOL)",
      "Done at partner eye hospitals",
      "Pre-operation check-up",
      "Follow-up after surgery",
      "Bring NID copy, 1 passport photo and 2 mobile numbers",
      "Supported by Dutch-Bangla Bank PLC",
    ],
    cta: "Apply For Free Surgery",
  },
  {
    slug: "glaucoma-screening",
    title: "Glaucoma Screening",
    icon: "fa-search",
    image: plumbing,
    imageAlt: realPhotos.baniachong.alt,
    summary: "Glaucoma steals sight silently. Our screening programmes find it early, when vision can still be saved.",
    items: [
      "Eye pressure (IOP) measurement",
      "Optic nerve examination",
      "Screening for people over 40",
      "Screening for families with glaucoma history",
      "Referral for treatment",
      "Screening records kept 2014 – 2019",
    ],
    cta: "Book a Screening",
  },
  {
    slug: "free-friday-opd",
    title: "Anwar Hossain Free Friday OPD",
    icon: "fa-clinic-medical",
    image: maintenance,
    imageAlt: realPhotos.clinic.alt,
    summary: "A free outpatient eye clinic every Friday, 9 AM to 12 PM, at our Bhuter Goli office in Kalabagan.",
    items: [
      "Every Friday, 9:00 AM – 12:00 PM",
      "Free eye check-up by doctors",
      "Cataract, conjunctivitis, pterygium and other cases",
      "Running since 6 December 2013",
      "Supported by Anwar Hossain Foundation",
      "Bhuter Goli office, Kalabagan, Dhaka",
    ],
    cta: "Visit This Friday",
  },
  {
    slug: "school-sight-testing",
    title: "School Sight Testing",
    icon: "fa-school",
    image: amc,
    imageAlt: realPhotos.certificate.alt,
    summary: "Vision testing for school students, so that poor eyesight does not hold any child back in class.",
    items: [
      "Eye chart vision testing in schools",
      "Finding short and long sight early",
      "Advice for parents and teachers",
      "Referral for spectacles",
      "Eye care awareness for students",
      "Programmes arranged with schools",
    ],
    cta: "Invite Us To Your School",
  },
  {
    slug: "seminars-scholarship",
    title: "Eye Seminars & Scholarships",
    icon: "fa-graduation-cap",
    image: vrf,
    imageAlt: realPhotos.session.alt,
    summary: "Eye health seminars on World Sight Day and medical and engineering scholarships for meritorious students.",
    items: [
      "World Sight Day eye seminars",
      "Talks at Dhaka National Medical College",
      "Eye health awareness programmes",
      "DUS merit scholarship (medical & engineering)",
      "Scholarship supported by Everway Yarn Dyeing Ltd",
      "Scholarships reported at AGM 2020",
    ],
    cta: "Learn About Scholarships",
  },
];

export const whyUs = [
  { icon: "fa-hand-holding-heart", title: "Completely Free Service", text: "Check-ups, camps and cataract operations are free for poor and needy patients." },
  { icon: "fa-user-md", title: "Experienced Eye Doctors", text: "Led by eye specialists, including a Professor of Ophthalmology." },
  { icon: "fa-certificate", title: "Registered Organisation", text: "Government registered — Reg. No. Dha-08926, dated 28-07-2011." },
  { icon: "fa-hands-helping", title: "Strong Partners", text: "Working with Dutch-Bangla Bank, Lions Eye Hospital, Anwar Hossain Foundation and more." },
  { icon: "fa-users", title: "Dedicated Members", text: "Doctors, engineers, businessmen and volunteers united for sight." },
  { icon: "fa-heart", title: "Unite For Sight", text: "Our motto: no one should lose their sight for lack of money." },
];

export const processSteps = [
  { title: "Contact Us", text: "Call 01611-150748 or come to our Friday OPD at Bhuter Goli, Kalabagan." },
  { title: "Free Eye Check-up", text: "Our doctors examine your eyes and find out what treatment you need." },
  { title: "Bring Documents", text: "For surgery bring your NID copy, one passport-size photo and two mobile numbers." },
  { title: "Free Treatment", text: "Cataract surgery with lens is done free at our partner eye hospitals." },
  { title: "Follow-Up", text: "We check your eyes again after treatment to make sure you see well." },
];

export const faqs = [
  { q: "What is Dristy Unnayan Sangstha (DUS)?", a: "DUS is a non-profit organisation in Dhaka, founded in 2010 and registered in 2011 (Reg. No. Dha-08926, 28-07-2011), that gives free eye treatment to poor and needy people." },
  { q: "Is the treatment really free?", a: "Yes. Eye check-ups at our Friday OPD, eye camps and cataract operations with lens are free for needy patients." },
  { q: "When is the Free Friday OPD open?", a: "Every Friday from 9:00 AM to 12:00 PM at our office, 4 Circular Road, Bhuter Goli, Kalabagan, Dhaka." },
  { q: "What do I need for free cataract surgery?", a: "One original NID and a photocopy, one passport-size photo, and two mobile numbers." },
  { q: "Which hospitals do the surgery?", a: "DUS Eye Hospital (Mohammadpur), Lions Eye Hospital (Agargaon) and Dr. Sahid Eye Hospital (Habiganj)." },
  { q: "How can I become a member or volunteer?", a: "Call us at 01611-150748 or email dristyunnayan@gmail.com. Doctors, students and anyone who wants to help are welcome." },
  { q: "How can I donate?", a: "Contact us by phone or email. Every donation helps restore someone's sight." },
];
