// Unique content for each service detail page (keyed by service slug).
export type ServiceDetail = {
  intro: string;
  stats: { value: string; label: string }[];
  signsTitle: string;
  signs: string[];
  benefits: { icon: string; title: string; text: string }[];
  faqs: { q: string; a: string }[];
};

export const serviceDetails: Record<string, ServiceDetail> = {
  "free-eye-camp": {
    intro: "Many poor people in Bangladesh never see an eye doctor. Our free eye camps bring specialists to them — checking eyes, giving medicine and selecting cataract patients for free surgery.",
    stats: [{ value: "Free", label: "check-up & medicine" }, { value: "Dhaka", label: "& village camps" }, { value: "2010", label: "founded" }],
    signsTitle: "Come To A Camp If You Have",
    signs: ["Blurred or cloudy vision", "Difficulty reading or seeing far", "Red, watery or painful eyes", "White spot in the eye (cataract)", "Headache after reading", "No eye check-up for years"],
    benefits: [
      { icon: "fa-hand-holding-heart", title: "No Cost", text: "Check-up and basic medicine are completely free." },
      { icon: "fa-user-md", title: "Specialist Doctors", text: "Patients are examined by experienced eye doctors." },
      { icon: "fa-route", title: "Close To Home", text: "Camps are held where poor people live." },
    ],
    faqs: [
      { q: "Who can come to the eye camp?", a: "Anyone, especially poor and elderly people who cannot afford eye treatment." },
      { q: "How do I know when the next camp is?", a: "Call 01611-150748 to know the date and place of the next camp." },
      { q: "Can my organisation host a camp?", a: "Yes. Contact us to arrange a free eye camp in your area." },
    ],
  },
  "cataract-surgery": {
    intro: "Cataract is the biggest cause of blindness in Bangladesh, and a simple operation can cure it. With support from Dutch-Bangla Bank PLC, DUS arranges free cataract surgery with lens for poor patients.",
    stats: [{ value: "Free", label: "surgery with lens" }, { value: "3", label: "partner hospitals" }, { value: "DBBL", label: "supported" }],
    signsTitle: "What To Bring For Surgery",
    signs: ["Original National ID card", "One photocopy of the NID", "One passport-size photo", "Two mobile numbers", "Previous eye reports (if any)", "One attendant with the patient"],
    benefits: [
      { icon: "fa-eye", title: "Sight Restored", text: "Most patients see clearly again after surgery." },
      { icon: "fa-hospital", title: "Trusted Hospitals", text: "DUS Eye Hospital, Lions Eye Hospital and Dr. Sahid Eye Hospital." },
      { icon: "fa-hand-holding-usd", title: "Fully Funded", text: "The lens and operation cost is covered." },
    ],
    faqs: [
      { q: "Where is the surgery done?", a: "DUS Eye Hospital (Mohammadpur, Dhaka – 01941-431532), Lions Eye Hospital (Agargaon – 01303-256467) or Dr. Sahid Eye Hospital (Habiganj – 01777-437667)." },
      { q: "Is the lens included?", a: "Yes, the operation is done free with lens." },
      { q: "Who pays for it?", a: "The programme is funded by Dutch-Bangla Bank PLC through DUS." },
    ],
  },
  "glaucoma-screening": {
    intro: "Glaucoma damages the eye nerve slowly and without pain. Lost sight cannot come back — so early screening is the only protection. DUS runs glaucoma screening programmes for people at risk.",
    stats: [{ value: "40+", label: "age group" }, { value: "2014–19", label: "screening records" }, { value: "Early", label: "detection" }],
    signsTitle: "Who Should Be Screened",
    signs: ["People over 40 years", "Family history of glaucoma", "Diabetes or high blood pressure", "Frequent change of spectacles", "Seeing halos around lights", "Narrowing side vision"],
    benefits: [
      { icon: "fa-shield-alt", title: "Save Your Sight", text: "Early treatment stops further vision loss." },
      { icon: "fa-stethoscope", title: "Simple Tests", text: "Eye pressure and nerve checks are quick and painless." },
      { icon: "fa-notes-medical", title: "Proper Referral", text: "Patients are guided to the right treatment." },
    ],
    faqs: [
      { q: "Does glaucoma have symptoms?", a: "Usually not at first. That is why regular screening after 40 is important." },
      { q: "Is the screening free?", a: "Screening at our camps and Friday OPD is free for needy patients." },
      { q: "Can glaucoma be cured?", a: "Lost sight cannot return, but treatment can stop further damage." },
    ],
  },
  "free-friday-opd": {
    intro: "Started on 6 December 2013 and inaugurated by Advisor Syeed Milky, the free Friday eye OPD has run every week since. From 1 July 2014 it continues as the Anwar Hossain Free Friday OPD, supported by Anwar Hossain Foundation.",
    stats: [{ value: "Every", label: "Friday" }, { value: "9–12", label: "AM to noon" }, { value: "2013", label: "running since" }],
    signsTitle: "Cases We See At The OPD",
    signs: ["Cataract", "Conjunctivitis (CDC)", "Pterygium", "Refractive errors", "Eye allergy and infection", "Other eye problems"],
    benefits: [
      { icon: "fa-calendar-check", title: "Every Week", text: "Open every Friday morning without fail." },
      { icon: "fa-map-marker-alt", title: "Easy To Reach", text: "Bhuter Goli office, Kalabagan, Dhaka." },
      { icon: "fa-microscope", title: "Good Instruments", text: "Instruments donated by Saiyeed Ahmed Memorial Foundation." },
    ],
    faqs: [
      { q: "Do I need an appointment?", a: "No. Just come on Friday between 9 AM and 12 PM." },
      { q: "Where is the OPD?", a: "4, Circular Road, Bhuter Goli, Kalabagan, Dhaka." },
      { q: "Is there any fee?", a: "No, the OPD is free." },
    ],
  },
  "school-sight-testing": {
    intro: "Many children cannot see the blackboard clearly and nobody notices. Our school sight testing programme checks every student's vision and helps them get the care they need.",
    stats: [{ value: "Schools", label: "in Dhaka" }, { value: "Free", label: "vision test" }, { value: "Early", label: "detection" }],
    signsTitle: "Signs A Child Needs An Eye Test",
    signs: ["Sitting very close to the TV or board", "Squinting or rubbing eyes", "Headache after study", "Poor results without reason", "Holding books too close", "One eye turning in or out"],
    benefits: [
      { icon: "fa-child", title: "Better Learning", text: "Clear sight helps children study well." },
      { icon: "fa-glasses", title: "Spectacle Referral", text: "Children who need glasses are guided." },
      { icon: "fa-chalkboard-teacher", title: "Awareness", text: "Teachers and parents learn eye care basics." },
    ],
    faqs: [
      { q: "How can our school join?", a: "Call 01611-150748 or email dristyunnayan@gmail.com to arrange a visit." },
      { q: "Is there any charge?", a: "No, school sight testing is free." },
      { q: "What age groups do you test?", a: "Primary and secondary school students." },
    ],
  },
  "seminars-scholarship": {
    intro: "DUS spreads eye health knowledge through seminars — such as World Sight Day and World White Cane Day programmes at Dhaka National Medical College — and supports bright students with merit scholarships.",
    stats: [{ value: "World", label: "Sight Day" }, { value: "Medical", label: "& engineering" }, { value: "Merit", label: "scholarships" }],
    signsTitle: "What We Do",
    signs: ["World Sight Day seminars", "World White Cane Day programmes", "Routine eye check-up awareness", "Talks for doctors and students", "Medical scholarship", "Engineering scholarship"],
    benefits: [
      { icon: "fa-lightbulb", title: "Awareness", text: "People learn to protect their eyes." },
      { icon: "fa-graduation-cap", title: "Support Students", text: "Scholarships for meritorious students." },
      { icon: "fa-handshake", title: "Partners", text: "Scholarship supported by Everway Yarn Dyeing Ltd." },
    ],
    faqs: [
      { q: "Who gives the scholarship?", a: "The DUS merit scholarship is supported by Everway Yarn Dyeing Ltd." },
      { q: "Who can apply?", a: "Meritorious medical and engineering students in financial need. Contact us for details." },
      { q: "Can we invite DUS for a seminar?", a: "Yes, contact us to arrange an eye health seminar." },
    ],
  },
};
