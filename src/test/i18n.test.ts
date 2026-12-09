import { describe, expect, it } from "vitest";
import { translate } from "@/lib/i18n";
import { company, faqs, processSteps, services, whyUs } from "@/lib/site";
import { serviceDetails } from "@/lib/service-details";
import { realPhotos, verifiedReports } from "@/lib/verified-reports";

const hasEnglishWord = (s: string) => /[A-Za-z]{2,}/.test(s.replace(/[\w.]+@[\w.]+/g, ""));

describe("English / Bangla toggle", () => {
  it("leaves English text untouched", () => {
    expect(translate("en", "About Us")).toBe("About Us");
    expect(translate("en", company.phone)).toBe("01611-150748");
  });
  it("shows numbers in Bangla digits", () => {
    expect(translate("bn", "01611-150748")).toBe("০১৬১১-১৫০৭৪৮");
    expect(translate("bn", "26,695")).toBe("২৬,৬৯৫");
  });
  it("has Bangla for every service, FAQ, step, report and photo caption", () => {
    const all = [
      company.name, company.address, company.hours,
      ...services.flatMap((s) => [s.title, s.summary, s.cta, ...s.items]),
      ...whyUs.flatMap((w) => [w.title, w.text]),
      ...processSteps.flatMap((p) => [p.title, p.text]),
      ...faqs.flatMap((f) => [f.q, f.a]),
      ...Object.values(serviceDetails).flatMap((d) => [
        d.intro, d.signsTitle, ...d.signs,
        ...d.stats.flatMap((s) => [s.value, s.label]),
        ...d.benefits.flatMap((b) => [b.title, b.text]),
        ...d.faqs.flatMap((f) => [f.q, f.a]),
      ]),
      ...verifiedReports.flatMap((r) => [r.title, r.summary, r.date, r.source, ...r.metrics.flatMap((m) => [m.value, m.label])]),
      ...Object.values(realPhotos).flatMap((p) => [p.alt, p.date, p.credit]),
    ];
    const missing = all.filter((s) => hasEnglishWord(translate("bn", s)));
    expect(missing).toEqual([]);
  });
});
