
import { FileText, CheckCircle2 } from "lucide-react";

function localized(value, locale) {
  if (typeof value === "string") return value;

  return value?.[locale] ?? value?.ar ?? "";
}

function getTermText(term, locale) {
  if (!term) return "";

  if (typeof term === "string") return term;

  return localized(
    term.text ?? term.description ?? term.label ?? term,
    locale
  );
}

export function PropertyContractTerms({
  terms = [],
  locale = "ar",
}) {
  const isArabic = locale === "ar";

  const items = Array.isArray(terms)
    ? terms
        .map((term, index) => ({
          id:
            term &&
            typeof term === "object" &&
            term.id != null
              ? term.id
              : index,
          text: getTermText(term, locale),
        }))
        .filter((term) => term.text.trim())
    : [];

  return (
    <section className="space-y-5">
      <div className="flex items-center gap-3">
        <div className="flex size-11 items-center justify-center rounded-xl bg-[#EAF8F6] text-[#20AAA6]">
          <FileText size={22} />
        </div>

        <h2 className="text-xl font-black text-[#071F1D]">
          {isArabic
            ? "شروط التعاقد"
            : "Contract Terms"}
        </h2>
      </div>

      {items.length > 0 ? (
        <div className="rounded-2xl border border-[#E7EEEC] bg-white p-5 sm:p-6">
          <ul className="space-y-5">
            {items.map((term) => (
              <li
                key={term.id}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  size={21}
                  className="mt-1 shrink-0 text-[#20AAA6]"
                />

                <p className="text-sm leading-8 text-[#697C79]">
                  {term.text}
                </p>
              </li>
            ))}
          </ul>
        </div>
      ) : (
        <div className="rounded-2xl border border-[#E7EEEC] bg-[#F9FCFB] p-6">
          <p className="text-sm leading-7 text-[#697C79]">
            {isArabic
              ? "شروط التعاقد غير متاحة حاليًا."
              : "Contract terms are not available yet."}
          </p>
        </div>
      )}
    </section>
  );
}
