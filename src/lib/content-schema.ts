import { company, services } from "@/lib/site";
import { bn } from "@/lib/bn";
import { realPhotos } from "@/lib/verified-reports";
import aiEyeCamp from "@/assets/activity-eye-camp.jpg";
import aiCataract from "@/assets/activity-cataract.jpg";
import aiGlaucoma from "@/assets/activity-glaucoma.jpg";
import aiOpd from "@/assets/activity-friday-opd.jpg";

export type SettingField = { label: string; value: string; multiline?: boolean };
export const settingFields: SettingField[] = [
  { label: "Organisation name", value: company.name },
  { label: "Phone number", value: company.phone },
  { label: "Email address", value: company.email },
  { label: "Office address", value: company.address, multiline: true },
  { label: "Opening hours", value: company.hours, multiline: true },
];

export type ImageField = { field: string; src: string; label: string };
const semanticImages: ImageField[] = [
  { field: "site.logo", src: "/media/dus_logo_clear.png", label: "Website logo" },
  { field: "home.hero.0.img", src: "/media/hero-eye-examination-ai.jpg", label: "Home slideshow — eye examination" },
  { field: "home.hero.1.img", src: "/media/hero-baniachong-eye-test-ai.jpg", label: "Home slideshow — Baniachong" },
  { field: "home.hero.2.img", src: "/media/hero-mithamoin-workshop-ai.jpg", label: "Home slideshow — workshop" },
  { field: "home.about.img1", src: realPhotos.ashtagram.image, label: "Home about — main photo" },
  { field: "home.about.img2", src: realPhotos.speech.image, label: "Home about — second photo" },
  { field: "why.img1", src: realPhotos.presentation.image, label: "Why choose us — main photo" },
  { field: "why.img2", src: realPhotos.baniachongStage.image, label: "Why choose us — second photo" },
  { field: "aud.0.img", src: realPhotos.child.image, label: "Audience — school children" },
  { field: "aud.1.img", src: realPhotos.itna.image, label: "Audience — poor families" },
  { field: "aud.2.img", src: realPhotos.patients.image, label: "Audience — OPD patients" },
  { field: "aud.3.img", src: realPhotos.kishoreganj.image, label: "Audience — elderly people" },
  { field: "home.proj.img0", src: aiEyeCamp, label: "Home activity illustration — camps" },
  { field: "home.proj.img1", src: aiCataract, label: "Home activity illustration — surgery" },
  { field: "home.proj.img2", src: aiGlaucoma, label: "Home activity illustration — glaucoma" },
  { field: "home.proj.img3", src: aiOpd, label: "Home activity illustration — Friday OPD" },
  ...services.map((service, index) => ({ field: `services.${index}.image`, src: service.image, label: `Service — ${service.title}` })),
];

const extraPublicImages = [
  "/media/people-shaheen.jpg", "/media/people-abdul-wadud.jpg", "/media/agm-stage.jpg",
  "/media/agm-speech.jpg", "/media/alor-pothe-book.jpg", "/media/agm-2025-poster.jpg",
  "/media/agm-award-1.jpg", "/media/agm-award-2.jpg", "/media/agm-award-3.jpg",
  "/media/agm-award-4.jpg", "/media/agm-award-5.jpg", "/media/agm-2020-record-170148.jpg",
  "/media/agm-2020-record-170149.jpg", "/media/agm-2020-record-170415.jpg", "/media/agm-2020-record-170418.jpg",
  "/media/people-nurunnabi.jpg", "/media/people-shakhawat.jpg", "/media/people-abu-taher.jpg",
  "/media/people-talita.jpg", "/media/people-talita-family.jpg", "/media/people-zahid-family.jpg", "/media/people-bodiul.jpg",
];

export const imageFields: ImageField[] = Array.from(new Map([
  ...semanticImages,
  ...Object.values(realPhotos).map((photo) => ({ field: photo.image as string, src: photo.image as string, label: photo.alt as string })),
  ...extraPublicImages.map((src) => ({ field: src, src, label: src.split("/").pop() ?? src })),
].map((item) => [item.field, item])).values());

export const textDefaults = Object.keys(bn).sort((a, b) => a.localeCompare(b));
export const defaultBangla = (english: string) => bn[english] ?? "";
