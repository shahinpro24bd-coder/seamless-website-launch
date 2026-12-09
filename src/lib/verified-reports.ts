export const researchDate = "8 December 2026";

export const realPhotos = {
  examination: { image: "/media/dus-punak-eye-examination-2022.jpg", alt: "DUS founder examining a patient's eyes at the PUNAK camp, Rajarbag, 26 November 2022", credit: "DMP News", url: "https://dmpnews.org/চোখের-চিকিৎসায়-পুনাকের/", date: "26 November 2022" },
  presentation: { image: "/media/dus-punak-presentation-2022.jpg", alt: "DUS and PUNAK representatives at the Rajarbag camp, 26 November 2022", credit: "DMP News", url: "https://dmpnews.org/চোখের-চিকিৎসায়-পুনাকের/", date: "26 November 2022" },
  clinic: { image: "/media/dus-punak-clinic-2022.jpg", alt: "A patient receiving an eye examination at the DUS–PUNAK camp in 2022", credit: "DMP News", url: "https://dmpnews.org/চোখের-চিকিৎসায়-পুনাকের/", date: "26 November 2022" },
  patients: { image: "/media/dus-founder-patients-2025.jpg", alt: "Prof. Dr. Md. Shaheen Reza Chowdhury with patients in the DUS eye-care report published in May 2025", credit: "NewsBangla24", url: "https://www.newsbangla24.com/news/252966/Human-physician-Professor-Shaheen-Reza-Chowdhury-of-Bhatti-area", date: "26 May 2025" },
  itna: { image: "/media/dus-itna-camp-2025.jpg", alt: "DUS founder and organisers at the HBB-supported eye camp in Laimpasha, Itna, May 2025", credit: "Barta24 · collected photograph", url: "https://barta24.com/details/national/279047", date: "17 May 2025" },
  ashtagram: { image: "/media/dus-ashtagram-camp-2025.jpg", alt: "DUS founder examining an elderly patient's eyes at the Ashtagram camp on 5 December 2025", credit: "The Bangladesh Today", url: "https://thebangladeshtoday.com/bangla/country/2025/12/05/123408", date: "5 December 2025" },
  workshop: { image: "/media/dus-mithamoin-workshop-2026.jpg", alt: "Certificate presentation at DUS's primary eye-care skills workshop in Mithamoin on 10 October 2026", credit: "Dainik Bangla", url: "https://www.dainikbangla.com.bd/wholebd/86901/1791631294", date: "10 October 2026" },
  certificate: { image: "/media/dus-mithamoin-workshop-certificate-2026.jpg", alt: "A trainee receiving a certificate at the DUS primary eye-care workshop in Mithamoin, 10 October 2026", credit: "Dainik Purbokontho", url: "https://dainikpurbokontho.com/?p=2173", date: "10 October 2026" },
  session: { image: "/media/dus-mithamoin-workshop-session-2026.jpg", alt: "A training session at the DUS primary eye-care skills workshop, Mithamoin Upazila Health Complex, October 2026", credit: "bdchannel4", url: "https://www.bdchannel4.com/2026/10/10/workshop-on-primary-eye-care-skills-development-held-in-mithamoin/", date: "10 October 2026" },
  kishoreganj: { image: "/media/dus-kishoreganj-lions-camp-2017.jpg", alt: "Eye examinations at the free eye camp organised by DUS and Lions Club of Dhaka Imperial in Kishoreganj, February 2017", credit: "NTV Online", url: "https://www.ntvbd.com/bangladesh/113107/কিশোরগঞ্জে-বিনামূল্যে-চক্ষুশিবির", date: "18 February 2017" },
  itnaScreening: { image: "/media/dus-itna-cataract-screening-2025.jpg", alt: "DUS volunteers registering patients for free cataract surgery at Laimpasha High School, Itna, May 2025", credit: "NTV Online", url: "https://www.ntvbd.com/bangladesh/news-1558465", date: "18 May 2025" },
  baniachong: { image: "/media/dus-baniachong-examination-2025.jpg", alt: "Prof. Dr. Md. Shaheen Reza Chowdhury examining a woman's eyes at the Baniachong eye camp, Habiganj, June 2025", credit: "Shaistaganjer Bani", url: "https://shaistaganjerbani.com/বানিয়াচংয়ে-বিনামূল্যে/", date: "12 June 2025" },
  baniachongStage: { image: "/media/dus-baniachong-discussion-2025.jpg", alt: "Discussion meeting at the opening of the DUS-supervised Baniachong eye camp and cataract operation camping, June 2025", credit: "Shyamal Sylhet", url: "https://www.shyamalsylhet.net/news/128038", date: "12 June 2025" },
  baniachongEye: { image: "/media/dus-baniachong-eye-test-2025.jpg", alt: "An elderly man's eyes being tested at the Baniachong free eye camp funded by Dutch-Bangla Bank, June 2025", credit: "Sylhet Voice 24", url: "https://sylhetvoice24.com/news/882", date: "12 June 2025" },
  child: { image: "/media/dus-ashtagram-child-examination-2025.jpg", alt: "The DUS founder examining a young child's eyes at the Ashtagram free eye camp, 5 December 2025", credit: "Daily Eaibangla", url: "https://dailyeaibangla.com/সারাদেশ/অষ্টগ্রামে-স্বতন্ত্র-প্র/", date: "5 December 2025" },
  mithamoinCamp: { image: "/media/dus-mithamoin-camp-2025.jpg", alt: "Patients being examined at the free eye camp led by Prof. Dr. Shaheen Reza Chowdhury in Mithamoin, December 2025", credit: "Kalerdarpan24", url: "https://kalerdarpan24.com/2025/12/07/মিঠামইনে-স্বতন্ত্র-প্রার/", date: "7 December 2025" },
  speech: { image: "/media/dus-founder-speech-2026.jpg", alt: "Prof. Dr. Md. Shaheen Reza Chowdhury, Founder & Executive Director of DUS, speaking in Kishoreganj, 2026", credit: "Haor Barta 24", url: "https://haorbarta24.com/archives/304165", date: "27 April 2026" },
} as const;

export type VerifiedReport = {
  id: string;
  date: string;
  source: string;
  url: string;
  title: string;
  summary: string;
  photo?: keyof typeof realPhotos;
  metrics: { value: string; label: string; kind: "served" | "selected" | "historical" | "programme" }[];
};

// Figures belong to the cited report and period, not to a live cumulative counter.
export const verifiedReports: VerifiedReport[] = [
  {
    id: "mithamoin-2026", date: "10 October 2026", source: "Dainik Bangla", url: realPhotos.workshop.url,
    title: "Primary Eye-Care Skills In Mithamoin", photo: "workshop",
    summary: "DUS organised an HBB-supported primary eye-care skills workshop. Engineer Abdul Wadud Chowdhury chaired the event, and Founder & Executive Director Prof. Dr. Md. Shaheen Reza Chowdhury was the chief trainer. Participants received certificates and eye-care learning materials, with lectures, live demonstrations and practical sessions.",
    metrics: [{ value: "HBB", label: "Financial support", kind: "programme" }, { value: "2026", label: "Workshop year", kind: "programme" }],
  },
  {
    id: "ashtagram-2025", date: "5 December 2025", source: "The Bangladesh Today", url: realPhotos.ashtagram.url,
    title: "Free Eye Camp In Ashtagram", photo: "ashtagram",
    summary: "The newspaper reported that seven eye specialists treated approximately 1,300 people, provided spectacles to 850 and medicines to 900, and selected 200 patients for subsequent free cataract surgery at Dr. Sahid Eye Hospital in Habiganj. Selection for surgery is not the same as a completed operation.",
    metrics: [{ value: "~1,300", label: "Patients seen at this camp", kind: "served" }, { value: "200", label: "Selected for surgery", kind: "selected" }],
  },
  {
    id: "ghagra-mithamoin-2025", date: "29 August 2025", source: "Ruposi Desh", url: "https://ruposidesh.com/2025/08/29/মিঠামইনে-ডাসর-বিনামূল্য/",
    title: "Free Eye Camp In Ghagra, Mithamoin",
    summary: "Ruposi Desh reported a DUS free eye camp at Ghagra Nafeul Ulum Husainia Madrasa in Mithamoin, opened by Founder & Executive Director Prof. Dr. Shaheen Reza Chowdhury. Seven eye specialists saw about 2,000 patients; 850 received free spectacles, 1,000 free medicines and 205 were selected for free cataract surgery at Dr. Sahid Eye Hospital, Habiganj.",
    metrics: [{ value: "~2,000", label: "Patients seen at this camp", kind: "served" }, { value: "205", label: "Selected for surgery", kind: "selected" }],
  },
  {
    id: "founder-profile-2025", date: "26 May 2025", source: "NewsBangla24", url: realPhotos.patients.url,
    title: "Eye Care For Haor Communities", photo: "patients",
    summary: "NewsBangla24 profiled DUS's founder and its work in Kishoreganj, Habiganj and Sunamganj, including the Anwar Hossain Free Friday clinic in Kalabagan. The report described roughly 35,000 free cataract operations under DUS arrangements, including lenses, medicines and spectacles. This is a newspaper-reported historical figure, not an independently audited or current total.",
    metrics: [{ value: "~35,000", label: "Operations reported by May 2025", kind: "historical" }, { value: "Friday", label: "Free Kalabagan clinic", kind: "programme" }],
  },
  {
    id: "itna-2025", date: "17 May 2025", source: "Barta24", url: realPhotos.itna.url,
    title: "Free Eye Care In Laimpasha, Itna", photo: "itna",
    summary: "Barta24 reported eye examinations, cataract screening, medicines and spectacles for approximately 1,000 people in Laimpasha, Itna. DUS supervised the camp, Humanity Beyond Barriers (HBB), USA funded it, and Haji Tara Pasha Foundation provided local support. Cataract patients were listed for later free surgery.",
    metrics: [{ value: "~1,000", label: "People seen at this camp", kind: "served" }, { value: "HBB", label: "Camp funding", kind: "programme" }],
  },
  {
    id: "punak-2022", date: "26 November 2022", source: "DMP News", url: realPhotos.examination.url,
    title: "DUS & PUNAK At Rajarbag", photo: "examination",
    summary: "Dhaka Metropolitan Police's news service documented a joint DUS–PUNAK camp at Bangladesh Police Auditorium, Rajarbag. Ten doctors provided free eye care to more than 250 police personnel and family members. Engineer Abdul Wadud Chowdhury chaired the event; DUS's Founder & Executive Director was a special guest. The same event was also covered by Ittefaq and Desh Rupantor.",
    metrics: [{ value: "250+", label: "Patients at this camp", kind: "served" }, { value: "10", label: "Doctors at this camp", kind: "programme" }],
  },
  {
    id: "baniachong-2025", date: "12 June 2025", source: "Shaistaganjer Bani", url: "https://shaistaganjerbani.com/বানিয়াচংয়ে-বিনামূল্যে/",
    title: "Eye Camp & Cataract Camping In Baniachong", photo: "baniachong",
    summary: "Local reports from Habiganj describe a free eye camp, cataract screening and operation camping in Baniachong, funded by Dutch-Bangla Bank PLC, supervised by DUS Dhaka and organised by the volunteer group Manobik Baniachong. Prof. Dr. Md. Shaheen Reza Chowdhury attended as DUS's Executive Director.",
    metrics: [{ value: "Dutch-Bangla", label: "Camp funding", kind: "programme" }, { value: "Habiganj", label: "District", kind: "programme" }],
  },
  {
    id: "kishoreganj-2017", date: "18 February 2017", source: "NTV Online", url: "https://www.ntvbd.com/bangladesh/113107/কিশোরগঞ্জে-বিনামূল্যে-চক্ষুশিবির",
    title: "Lions Club & DUS Eye Camp In Kishoreganj", photo: "kishoreganj",
    summary: "NTV reported a free eye camp in Kishoreganj jointly organised by Lions Club of Dhaka Imperial and Dristy Unnayan Sangstha (DUS). The camp was opened by the chairman of the district council.",
    metrics: [{ value: "2017", label: "Camp year", kind: "programme" }, { value: "Lions Club", label: "Joint organiser", kind: "programme" }],
  },
  {
    id: "press-2019", date: "16 July 2019", source: "The New Nation", url: "https://dailynewnation.com/news/332832",
    title: "A Record Of Free Eye Service",
    summary: "The New Nation reported that DUS had provided eye care to 26,695 people through 29 camps by July 2019. It identified Dr. Md. Shaheen Reza as Founder & Secretary General and described free Friday treatment in Circular Road and Bhuter Goli. These figures refer to the 2019 report, not today's totals.",
    metrics: [{ value: "26,695", label: "People reported by July 2019", kind: "historical" }, { value: "29", label: "Camps reported by July 2019", kind: "historical" }],
  },
];
