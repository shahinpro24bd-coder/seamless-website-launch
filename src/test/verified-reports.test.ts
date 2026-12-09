import { describe, expect, it } from "vitest";
import { verifiedReports, realPhotos } from "@/lib/verified-reports";
import { services } from "@/lib/site";

describe("Dated DUS records", () => {
  it("keeps the 26,695 patients and 29 camps scoped to July 2019", () => {
    const report = verifiedReports.find((r) => r.id === "press-2019");
    expect(report?.date).toBe("16 July 2019");
    expect(report?.metrics).toEqual([
      { value: "26,695", label: "People reported by July 2019", kind: "historical" },
      { value: "29", label: "Camps reported by July 2019", kind: "historical" },
    ]);
  });
  it("records 200 Ashtagram patients as selected, not operated", () => {
    const report = verifiedReports.find((r) => r.id === "ashtagram-2025");
    expect(report?.date).toBe("5 December 2025");
    expect(report?.metrics.find((metric) => metric.value === "200")?.kind).toBe("selected");
  });
  it("keeps the 35,000 reported operations historical rather than a current total", () => {
    const report = verifiedReports.find((r) => r.id === "founder-profile-2025");
    expect(report?.date).toBe("26 May 2025");
    expect(report?.metrics.find((metric) => metric.value === "~35,000")?.kind).toBe("historical");
  });
  it("records the PUNAK camp on 26 November 2022 with 250+ patients and 10 doctors", () => {
    const report = verifiedReports.find((r) => r.id === "punak-2022");
    expect(report?.date).toBe("26 November 2022");
    expect(report?.metrics.map((metric) => metric.value)).toEqual(["250+", "10"]);
  });
  it("uses seventeen distinct field photographs", () => {
    expect(new Set(Object.values(realPhotos).map((p) => p.image)).size).toBe(17);
  });
  it("gives every service and every news card its own photograph", () => {
    expect(new Set(services.map((s) => s.image)).size).toBe(services.length);
    const reportPhotos = verifiedReports.flatMap((r) => (r.photo ? [r.photo] : []));
    expect(new Set(reportPhotos).size).toBe(reportPhotos.length);
  });
  it("uses distinct static photographs with public source provenance", () => {
    const photos = Object.values(realPhotos);
        for (const photo of photos) {
      expect(photo.image.startsWith("/media/dus-")).toBe(true);
      expect(photo.url.startsWith("https://")).toBe(true);
    }
  });
});
