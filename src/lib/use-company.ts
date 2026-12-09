import { company } from "@/lib/site";
import { useContentMap } from "@/lib/content-context";
import { textKey } from "@/lib/content";
import { bnDigits, useLang, type Lang } from "@/lib/i18n";
import { bn } from "@/lib/bn";

const localized = (content: ReturnType<typeof useContentMap>, value: string, lang: Lang) => {
  const entry = content[textKey(value)];
  if (entry) return lang === "bn" ? entry.bn : entry.en;
  if (lang === "en") return value;
  return bn[value] ?? bnDigits(value);
};

/** Contact details and their links come from the same editable settings. */
export function useCompany() {
  const { lang } = useLang();
  const content = useContentMap();
  const phone = localized(content, company.phone, lang);
  const rawPhone = content[textKey(company.phone)]?.en ?? company.phone;
  const phoneDigits = rawPhone.replace(/[^\d+]/g, "").replace(/^00/, "+");
  const international = phoneDigits.startsWith("+") ? phoneDigits : `+88${phoneDigits.replace(/^0/, "")}`;
  return {
    ...company,
    name: localized(content, company.name, lang),
    phone,
    email: localized(content, company.email, lang),
    address: localized(content, company.address, lang),
    hours: localized(content, company.hours, lang),
    phoneHref: `tel:${international}`,
    whatsappHref: `https://wa.me/${international.replace(/\D/g, "")}`,
  };
}
